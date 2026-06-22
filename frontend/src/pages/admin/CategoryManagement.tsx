import { Plus } from "lucide-react";
import CategoryTable from "../../components/category/CategoryTable";
import SplitText from "../../components/SplitText";
import CategoryTablePagination from "../../components/category/CategoryTablePagination";
import { useState } from "react";
import CategoryDialog from "../../components/category/CategoryDialog";

const CategoryManagement = () => {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState("")
  return (
    <>
      <div className="flex flex-col">
        <div className="flex justify-between ">
          <div>
            <SplitText
              text="Category Ledger"
              className="text-[#4C5200] text-xl font-bold tracking-wide"
              delay={35}
              duration={0.6}
              splitType="chars"
              from={{ opacity: 0, y: 15 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
            />
          </div>

          <div className="flex flex-row gap-5 items-center">
            <div>
              <input
                type="text"
                placeholder="Enter category name..."
                className="py-3 pl-4 pr-10 rounded-xl border border-[rgba(76,82,0,0.2)] bg-white text-gray-800 font-medium text-sm outline-none w-[280px] transition-all duration-200 placeholder:text-gray-400 hover:border-[#B3BF00] focus:border-[#DE9E36] focus:ring-2 focus:ring-[rgba(222,158,54,0.15)] shadow-sm"
              />
            </div>
            <button onClick={()=> setOpen(true)} className="flex flex-row gap-2 text-lg text-white bg-[#315c2b] p-2 rounded-lg border-2 border-green-800 hover:border-green-900 hover:bg-white hover:text-green-900">
              <Plus /> Add Category
            </button>
          </div>
          <CategoryDialog open={open} setOpen={setOpen} edit={edit} setEdit={setEdit}/>

          
        </div>

        <div className="mt-9">
          <CategoryTable setOpen={setOpen} setEdit={setEdit}/>
        </div>
        <CategoryTablePagination />
      </div>
    </>
  );
};

export default CategoryManagement;
