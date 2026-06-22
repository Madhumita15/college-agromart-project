import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import type { ProductInputType } from "../../typescript/type/product.type";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchema } from "../../services/validation/product.validation";
import { productInput } from "../../services/json/inputsData/product.input";
import DynamicInput from "../DynamicInput";
import { UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSeletor } from "../../services/helper/redux";
import { getAllCategory } from "../../store/slices/categorySlice";
import { createProduct, getAllProduct } from "../../store/slices/productSlice";
import { toast } from "sonner";

interface ProductDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ProductDialog = ({ open, setOpen }: ProductDialogProps) => {
  const [preview, setPreview] = useState("");
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { categoryList } = useAppSeletor((state) => state.category);
  const { loading, error } = useAppSeletor((state) => state.product);

  const {
    handleSubmit,
    formState: { errors },
    register,
    setValue,
    reset,
    control,
  } = useForm<ProductInputType>({
    resolver: yupResolver(productSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      category: "",
      image: null,
    },
  });

  // FIX 2: Explicitly type your submit handler using SubmitHandler generic
  const onSubmit: SubmitHandler<ProductInputType> = async (data) => {
    console.log("Form Successfully Submitted Data:", data);
    const formData = new FormData();
    formData.append("name", data.title);
    formData.append("price", data.price);
    formData.append("description", data.description);
    formData.append("categoryId", data.category);
    if (data.image) {
      formData.append("image", data.image);
    }
    try {
      const response = await dispatch(createProduct(formData)).unwrap();
      if (response.success === true) {
        toast.success(response.message);
        dispatch(getAllProduct());
      }
    } catch (error) {
      console.log(error);
    }
    reset();
    setOpen(false);
    setPreview("");
  };

  useEffect(() => {
    dispatch(getAllCategory());
  }, [dispatch]);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
      <DialogTitle className="bg-gradient-to-r from-[#DE9E36] via-[#B3BF00] to-[#4C5200] text-white font-bold tracking-wide text-sm py-3 px-5 shadow-sm">
        List New Crop Product
      </DialogTitle>

      <DialogContent className="pt-4 pb-3 px-5 bg-gray-50/30 overflow-y-auto max-h-[65vh]">
        {/* FIX 3: Explicitly bind types inside the onSubmit executor and add onError fallback tracker */}
        <form
          id="subscription-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {/* 1. Dynamic Text & Number Form Inputs */}
          <div className="space-y-3.5 pt-1">
            {productInput.map((input) => (
              <DynamicInput<ProductInputType>
                key={String(input.name)}
                label={input.label}
                required={input.required}
                register={register}
                type={input.type}
                name={input.name as keyof ProductInputType}
                errors={errors}
                loading={loading}
                isEdit={null}
              />
            ))}
          </div>

          {/* 2. Category Selector */}
          <Controller
            disabled={loading}
            name="category"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth size="small" error={!!errors?.category}>
                <InputLabel
                  id="category-label"
                  className="text-xs font-medium focus:text-[#4C5200]"
                  sx={{ "&.Mui-focused": { color: "#4C5200" } }}
                >
                  Select Category
                </InputLabel>
                <Select
                  {...field}
                  labelId="category-label"
                  label="Select Category"
                  className="rounded-xl bg-white text-xs transition-all duration-200"
                  sx={{
                    borderRadius: "10px",
                    "&.MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "rgba(76,82,0,0.2)" },
                      "&:hover fieldset": { borderColor: "#B3BF00" },
                      "&.Mui-focused fieldset": {
                        borderColor: "#DE9E36",
                        borderWidth: "2px",
                      },
                    },
                  }}
                >
                  {categoryList?.map((cat) => (
                    <MenuItem
                      key={cat._id}
                      value={cat._id}
                      className="hover:bg-[rgba(179,191,0,0.08)] text-xs"
                    >
                      {cat.name}
                    </MenuItem>
                  ))}
                </Select>
                {errors?.category && (
                  <FormHelperText className="text-red-500 font-medium ml-1">
                    {errors?.category?.message}
                  </FormHelperText>
                )}
              </FormControl>
            )}
          />

          {/* 3. File Upload Field */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[11px] font-bold text-[#4C5200] uppercase tracking-wider">
              Product Media Showcase
            </label>

            <label
              className={`group flex flex-row items-center space-x-3 border border-dashed rounded-xl p-3 cursor-pointer transition-all duration-200 bg-white ${
                errors?.image
                  ? "border-red-400 bg-red-50/20 hover:bg-red-50/40"
                  : "border-[rgba(76,82,0,0.25)] hover:border-[#DE9E36] hover:bg-[rgba(222,158,54,0.02)]"
              }`}
            >
              <div className="flex items-center justify-center mb-2">
                {preview ? (
                  <img
                    src={preview}
                    alt={t("registerPage.formTitle")}
                    width={90}
                    height={90}
                    className="rounded-full object-cover border-2 border-green-600 shadow-md"
                  />
                ) : (
                  <div className="w-[90px] h-[90px] rounded-full border-2 border-dashed border-gray-400 flex justify-center items-center text-sm text-gray-500 bg-white">
                    {t("registerPage.noImage")}
                  </div>
                )}
              </div>
              {/* Added native registration connection so react-hook-form can see validation state */}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  if (file) {
                    setValue("image", file, { shouldValidate: true });
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />

              <div className="flex-shrink-0 p-2 bg-[rgba(179,191,0,0.1)] rounded-full text-[#4C5200] group-hover:bg-[#DE9E36]/10 group-hover:text-[#DE9E36] transition-colors">
                <UploadCloud className="w-4 h-4 stroke-[2]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-700 truncate">
                  Click to upload crop image
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">
                  PNG, JPG, or WEBP (Max 2MB)
                </p>
              </div>
            </label>

            {errors?.image && (
              <p className="text-xs font-medium text-red-500 ml-1">
                {errors?.image?.message}
              </p>
            )}
          </div>
        </form>
      </DialogContent>
      {error && <p className="text-red-500">{error}</p>}

      <DialogActions className="p-3 bg-gray-50 border-t border-gray-100 flex justify-end space-x-1.5">
        <Button
          disabled={loading}
          onClick={() => setOpen(false)}
          className="px-4 py-1.5 rounded-xl text-gray-500 font-bold hover:bg-gray-100 text-xs normal-case transition-all"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          form="subscription-form"
          className="px-4 py-1.5 rounded-xl text-white font-bold bg-gradient-to-r from-[#DE9E36] to-[#4C5200] hover:opacity-90 active:scale-95 text-xs normal-case shadow-md transition-all duration-150"
        >
          {loading ? (
            <CircularProgress color="success" size={24} />
          ) : (
            "Publish Product"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDialog;
