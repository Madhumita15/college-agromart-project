export const ENDPOINT = {
  auth: {
    register: "/users/register",
    login: "/users/login",
    logout: "/users/logout",
    userById: "/users",
    allUsers: "/users/get"
  },
  farmer:{
    register: "/users/farmerregister",
    pending: "/users/pendingfarmer",
    approveById: "/users/farmerapprove",
    rejectById: "/users/farmerreject"
  },
  product: {
    create: "/products/create",
    list: "/products/",
  },
  category:{
    create: "/category/create",
    getCategory: "/category",
    

  }
};
