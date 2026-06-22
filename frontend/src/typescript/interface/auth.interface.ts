export interface InputInterface {
  label: string;
  type: string;
  required: boolean;
  name: string;
  disabled: boolean
}

export interface AuthState {
  loading: boolean;
  registerError: string | null;
  loginError: string | null;
  token: string | null;
  user: {
    id: string | null;
    role: string | null;
    name: string | null;
    email: string | null;
  } | null;
  role: string | null;
  userById: {
    cloudinaryId: string;
    createdAt: string;
    email: string;
    image: string;
    name: string;
    password: string;
    phone: string;
    role: string;
    updatedAt: string;
    _id: string;
  } | null;
  error: string | null;
  allUsers: {
    role: string;
    _id: string;
    nidNumber?: string;
    paymentMethod?: string;
    image: string;
    address?: string;
    name: string;
    email: string;
    phoneNumber: string;
    createdAt: string;



  }[]
}
