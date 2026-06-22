import * as yup from "yup";
import type { farmerType } from "../../typescript/type/farmer.type";
import type { TFunction } from "i18next"; // Strict type-only import

export const getFarmSchema = (t: TFunction): yup.ObjectSchema<farmerType> => {
  return yup.object({
    farmLocation: yup
      .string()
      .required(t("farmerPage.farmerValidation.locationRequired"))
      .min(2, t("farmerPage.farmerValidation.minLocation"))
      .max(100, t("farmerPage.farmerValidation.maxLocation"))
      .matches(
        /^[a-zA-Z\s.-]+$/,
        t("farmerPage.farmerValidation.validLocation"),
      ),
    NID: yup
      .string()
      .required(t("farmerPage.farmerValidation.nidRequired"))
      .matches(/^[0-9]+$/, t("farmerPage.farmerValidation.nidDigitsOnly"))
      .length(12, t("farmerPage.farmerValidation.nidLength")),
    paymentMethod: yup
      .string()
      .oneOf(["Cash", "UPI"])
      .required(t("farmerPage.farmerValidation.paymentRequired")),
  });
};
