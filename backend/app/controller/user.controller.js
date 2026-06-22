const User = require("../models/user");
const Farmer = require("../models/farmer");
const httpStatusCode = require("../utils/httpStatusCode");
const sendEmail = require("../utils/sendEmail");

const fs = require("fs");
const path = require("path");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const cloudinary = require("../config/cloudinary");

class UserController {
  async userregister(req, res) {
    try {
      const { name, email, password, phone, role } = req.body;

      const existUser = await User.findOne({ email });

      if (existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "User already exist",
        });
      }

      const salt = await bcrypt.genSalt(10);

      const hashPassword = await bcrypt.hash(password, salt);

      const userdata = new User({
        name,
        email,
        password: hashPassword,
        phone,
        role: "user",
      });

      if (req.file) {
        userdata.image = req.file.path;
        userdata.cloudinaryid = req.file.filename;
      }

      const result = await userdata.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "User created successfully",
          data: result,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async farmerregister(req, res) {
    try {
      const farmerUser = req.user;

      const { role, address, nidNumber, paymentMethod } = req.body;

      if (!address || !nidNumber || !paymentMethod) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "All field are required",
        });
      }

      console.log(farmerUser);

      const existUser = await User.findOne({ email: farmerUser.email });

      if (!existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "You are not User",
        });
      }

      // const salt = await bcrypt.genSalt(10);

      // const hashPassword = await bcrypt.hash(password, salt);

      const userdata = new Farmer({
        name: farmerUser.name,
        email: farmerUser.email,
        password: farmerUser.password,
        phone: farmerUser.phone,
        role: "user",
        image: existUser.image,
        address,
        nidNumber,
        paymentMethod,
      });

      const result = await userdata.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "User created successfully",
          data: result,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getfarmerrequest(req, res) {
    try {
      const pendingfarmer = await Farmer.find({
        $and: [{ role: "user" }, { status: "pending" }],
      });

      if (pendingfarmer.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Pending farmer not found",
        });
      }

      if (pendingfarmer) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "User created successfully",
          data: pendingfarmer,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async farmerapprove(req, res) {
    try {
      const id = req.params.id;

      const pendingfarmer = await Farmer.findById(id);

      if (!pendingfarmer) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Farmer is not pending",
        });
      }

      const existUser = await Farmer.findOne({ email: pendingfarmer.email });

      if (!existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Farmer does not exist",
        });
      }

      const result = await Farmer.findByIdAndUpdate(
        id,
        {
          role: "farmer",
          status: "approved",
        },
        {
          new: true,
        },
      );

      await User.findOneAndDelete({ email: pendingfarmer.email });

      await sendEmail(req, result);

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "User becomes farmer successfully",
          data: result,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async farmerreject(req, res) {
    try {
      const id = req.params.id;

      const pendingfarmer = await Farmer.findById(id);

      if (!pendingfarmer) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Farmer is not pending",
        });
      }

      const existUser = await Farmer.findOne({ email: pendingfarmer.email });

      if (!existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Farmer does not exist",
        });
      }

      const mailSend = await Farmer.findByIdAndUpdate(
        id,
        {
          status: "rejected",
        },
        {
          new: true,
        },
      );

      await sendEmail(req, mailSend);

      const result = await Farmer.findOneAndDelete({
        email: pendingfarmer.email,
      });

      if (result) {
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Farmer rejected successfully",
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "All fields are required",
        });
      }
      // const existuser = await User.findOne({ email });

      const existuser =
        (await User.findOne({ email })) || (await Farmer.findOne({ email }));

      if (!existuser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "user not found",
        });
      }

      let isCheck = await bcrypt.compare(password, existuser.password);

      if (!isCheck) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid Credentials",
        });
      }

      const token = jwt.sign(
        {
          id: existuser._id,
          name: existuser.name,
          email: existuser.email,
          phone: existuser.phone,
          password: existuser.password,
          role: existuser.role,
        },
        process.env.JWT_SECRECT,
        { expiresIn: "7d" },
      );

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User logged in successfully",
        data: {
          id: existuser._id,
          name: existuser.name,
          email: existuser.email,
          phone: existuser.phone,
          role: existuser.role,
        },
        token: token,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getUsers(req, res) {
    try {
      // const allUsers = await User.find();
      const allUsers = await User.find({
        role: { $ne: "admin" },
      });
      const allFarmers = await Farmer.find();

      const allexistingUsers = [...allUsers, ...allFarmers];

      if (allexistingUsers.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "All user gets successfully",
        allexistingUsers,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getUserById(req, res) {
    try {
      const id = req.params.id;

      const existuser =
        (await User.findById(id)) || (await Farmer.findById(id));
      // const existuser = await User.findById(id);

      if (!existuser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User gets successfully",
        data: existuser,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async logout(req, res) {
    try {
      res.clearCookie("token");

      return res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new UserController();
