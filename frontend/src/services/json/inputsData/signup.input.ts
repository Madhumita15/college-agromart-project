import type { InputInterface } from "../../../typescript/interface/auth.interface";

export const signup: InputInterface[] = [
  {
    label: "registerPage.inputs.name",
    type: "text",
    required: true,
    name: "name",
    disabled: false,
  },
  {
    label: "registerPage.inputs.email",
    type: "text",
    required: true,
    name: "email",
    disabled: false,
  },
  {
    label: "registerPage.inputs.password",
    type: "password",
    required: true,
    name: "password",
    disabled: false,
  },
  {
    label: "registerPage.inputs.phone",
    type: "text",
    required: true,
    name: "phone",
    disabled: false,
  },
];
