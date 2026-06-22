const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FarmerSchema = new Schema({
  name: {
    type: String,
    trim: true,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  password: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
    unique: true,
  },

  image: {
    type: String,
    default: "",
  },

  cloudinaryId: {
    type: String,
    default: "",
  },

  role: {
    type: String,
    enum: ["user", "farmer", "admin"],
    default: "user",
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  
  address: {
    type: String,
    trim: true,
    required: true
  },

  nidNumber: {
    type: String,
    trim: true,
    required: true,
  },

  paymentMethod: {
    type: String,
    enum: ["Cash", "UPI"],
    trim: "Cash",
    required: true,
  }
},
  {
    timestamps: true,
    versionKey: false
  });


// wishlist: [
//   {
//     type: Schema.Types.ObjectId,
//     ref: "product",
//   },
// ],

// cart: [
//   {
//     product: {
//       type: Schema.Types.ObjectId,
//       ref: "product",
//     },
//     quantity: {
//       type: Number,
//       default: 1,
//     },
//   },
// ],




const FarmerModel = mongoose.model('farmer', FarmerSchema);

module.exports = FarmerModel
