export type SignupType = { 
    name: string
    email: string
    password: string
    image: File | null
    phone: string
    
    
}

export type LoginType = {
    email: string,
    password: string
}


export type ContactType = {
  name: string;
  email: string
  subject: string;
  message: string
}

export type RegisterFormValues = {
   name: string,
   email: string,
   password: string,
   image: File | null,
   phone: string
 }

 export type ErrorResponse = {
  success: false;
  message: string;
};

 
export type RegisterResponse = {
  success: boolean;
  message: string;
  data: {
    id: string;
    role: string;
    name: string;
    email: string;
    image: string | null;
  };
};

export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    id: string;
    role: string;
    name: string;
    email: string;
  };
  token: string
};

 