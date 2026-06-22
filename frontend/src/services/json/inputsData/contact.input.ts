import type { InputInterface } from "../../../typescript/interface/auth.interface";

export const contactUs: InputInterface[] = [
  {
    label: "Full Name",
    type: "text",
    required: true,
    name: "name",
    disabled: false,
  },
  {
    label: "Email",
    type: "text",
    required: true,
    name: "email",
    disabled: false,
  },
  {
    label: "Subject",
    type: "text",
    required: true,
    name: "subject",
    disabled: false,
  },
  {
    label: "Message",
    type: "textarea",
    required: true,
    name: "message",
    disabled: false,
  },
];
