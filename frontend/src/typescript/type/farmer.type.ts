export type farmerType = {
    farmLocation: string;
    NID: string
    paymentMethod: string
   
}

export type FarmerInitialState = {
  error: string | null;
  loading: boolean;
  pendingFarmerList: {
    _id: string;
    nidNumber: string;
    paymentMethod: string;
    address: string;
    role: string;
    createdAt: string;
    name: string;
    email: string;
    image: string;
    phoneNumber: string;

  }[]
}