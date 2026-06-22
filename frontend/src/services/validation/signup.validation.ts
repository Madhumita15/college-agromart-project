import * as yup from "yup";
import type { SignupType } from "../../typescript/type/auth.type";
import type { TFunction } from "i18next";

// Wrap the schema initialization in a function that receives the translation instance 't'
export const signupSchema = (t: TFunction): yup.ObjectSchema<SignupType> => {
  return yup.object({
    name: yup
      .string()
      .required(t("validation.nameRequired"))
      .matches(/^[A-Za-z\s'-]+$/, t("validation.nameInvalid")),
    email: yup
      .string()
      .required(t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    password: yup
      .string()
      .required(t("validation.passwordRequired"))
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        t("validation.passwordStrong"),
      ),
    phone: yup
      .string()
      .required(t("validation.phoneRequired"))
      .matches(/^\d+$/, t("validation.phoneOnlyDigits"))
      .length(10, t("validation.phoneLength")),
    image: yup
      .mixed<File>()
      .nullable()
      .required("Profile image is required")
      .test(
        "fileRequired",
        "Profile Image is required",
        (value) => value instanceof File,
      ),
  });
};
