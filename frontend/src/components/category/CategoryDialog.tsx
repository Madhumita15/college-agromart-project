import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState, type FormEvent } from "react";
import { useAppDispatch, useAppSeletor } from "../../services/helper/redux";
import {
  createCategory,
  getCategoryById,
  updateCategory,
} from "../../store/slices/categorySlice";
import { toast } from "sonner";

export interface CategoryDialogInterface{
    open: boolean;
    edit: string;
    setOpen: (open: boolean)=> void;
    setEdit: (edit: string)=> void
}

const CategoryDialog:React.FC<CategoryDialogInterface> = ({ open, setOpen, edit, setEdit }) => {
  const [category, setCategory] = useState<string>("");
  const [error, setError] = useState<string | null>("");
  const dispatch = useAppDispatch();
  const {
    loading,
    error: sliceError,
    categoryById,
  } = useAppSeletor((state) => state.category);
//   console.log("categoryBiId", categoryById);
  const categoryName = categoryById && categoryById.name;

//   console.log("categoryName", categoryName);

  const handleClose = () => {
    setOpen(false);
    setCategory("");
    setError("");
    setEdit("");
  };

  useEffect(() => {
    if (edit) {
      setCategory(categoryName);
    }

    dispatch(getCategoryById(edit));
  }, [edit, dispatch, categoryName]);

  const validateCategory = (value: string) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Category is required";
    }

    if (trimmedValue.length < 3) {
      return "Category must be at least 3 characters";
    }

    if (trimmedValue.length > 50) {
      return "Category cannot exceed 50 characters";
    }

    if (/^\d+$/.test(trimmedValue)) {
      return "Category cannot contain only numbers";
    }

    if (!/^[A-Za-z\s&-]+$/.test(trimmedValue)) {
      return "Only letters, spaces, &, and - are allowed";
    }

    return "";
  };

  const handleSubmit = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationError = validateCategory(category);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    const payload = {
      name: category.trim(),
    };

    // console.log(payload);

    try {
      if (edit) {
        const response = await dispatch(updateCategory({id: edit, data: payload})).unwrap()
        // console.log(response)
        if(response.data.success){
            toast.success(response.data.message)
            setCategory("")
            handleClose()
        }
      } else {
        const response = await dispatch(createCategory(payload)).unwrap();

        // console.log("dialog response",response)
        if (response.success === true) {
          toast.success(response.message);
          setCategory("");
          handleClose();
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={() => handleClose}>
        <DialogTitle className="text-center font-bold text-green-800">
          {edit ? "Update" : "Create"} Category
        </DialogTitle>
        <DialogContent className="w-[400px] mt-4">
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              className="w-full border-2 mt-3 rounded-md"
              autoFocus
              disabled={loading}
              id="category"
              name="category"
              label={edit ? "" : "Enter Product Category.."}
              type="text"
              fullWidth
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);

                if (error) {
                  setError("");
                }
              }}
              error={Boolean(error)}
              helperText={error}
            />
          </form>
        </DialogContent>
        {sliceError && <p className="text-red-500 text-center">{sliceError}</p>}
        <DialogActions>
          <Button
            disabled={loading}
            onClick={handleClose}
            variant="outlined"
            color="warning"
          >
            Cancel
          </Button>
          <Button
            disabled={loading}
            type="submit"
            variant="contained"
            color="success"
            form="subscription-form"
          >
            {loading ? (
              <CircularProgress size={24} color="success" />
            ) : edit ? (
              "Update"
            ) : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CategoryDialog;
