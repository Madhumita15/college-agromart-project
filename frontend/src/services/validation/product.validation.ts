import * as yup from "yup";
import type { ProductInputType } from "../../typescript/type/product.type";

export const productSchema:yup.ObjectSchema<ProductInputType> = yup.object({
  title: yup.string().required("Title is Required").matches(/^[A-Za-z\s-.,]+$/, "Only letters, spaces, hyphens (-), dot(.) and commas (,) are allowed"),
  price: yup.string().matches(/^\d+$/, "Price must be number").required("Price per KG is required"),
  category: yup.string().required("Category is Reuired"),
  description: yup.string().required("Description is required").matches(/^[A-Za-z\s-.,]+$/, "Only letters, spaces, hyphens (-), dot(.) and commas (,) are allowed"),
  image: yup
    .mixed<File>()
    .nullable()
    .required("Product Image is Required")
    .test(
      "fileRequired",
      "Product Image is required",
      (value) => value instanceof File,
    ),
});
