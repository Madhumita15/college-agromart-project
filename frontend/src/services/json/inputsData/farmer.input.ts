import type { InputInterface } from "../../../typescript/interface/auth.interface";

export const FarmerInput: InputInterface[] = [
    {
        label: "",
        type: "text",
        required: false,
        name: "name",
        disabled: true
    },
    {
        label: "",
        type: "text",
        required: false,
        name: "email",
        disabled: true
    },
    {
        label: "",
        type: "text",
        required: false,
        name: "phoneNumber",
        disabled: true
    },
    {
        label: "farmerPage.inputs.farmLocation",
        type: "text",
        required: true,
        name: "farmLocation",
        disabled: false
    },
    {
        label: "farmerPage.inputs.NID",
        type: "text",
        required: true,
        name: "NID",
        disabled: false
    }
];