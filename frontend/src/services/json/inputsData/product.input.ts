import type { InputInterface } from "../../../typescript/interface/auth.interface";

export const productInput: InputInterface[] = [
  {
    label: "Title",
    type: "text",
    required: true,
    name: "title",
    disabled: false,
  },
  {
    label: "Description",
    type: "text",
    required: true,
    name: "description",
    disabled: false,
  },
  {
    label: "Price",
    type: "text",
    required: true,
    name: "price",
    disabled: false,
  },
  
];
