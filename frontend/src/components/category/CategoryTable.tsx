import { Edit2, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSeletor } from "../../services/helper/redux";
import { useEffect } from "react";
import { deleteCategory, getAllCategory } from "../../store/slices/categorySlice";
import { toast } from "sonner";


export interface CategoryTableInterface{
  setOpen: (open: boolean)=> void;
  setEdit: (edit: string)=> void

}



const CategoryTable:React.FC<CategoryTableInterface> = ({setOpen, setEdit}) => {
  const {categoryList} = useAppSeletor((state)=> state.category)
  const {user} = useAppSeletor((state)=> state.auth)
  const dispatch = useAppDispatch()
  console.log(categoryList)
  const filteredCategoryList = categoryList?.filter((category)=> category.farmerId === user?.id  )


  const handleCategoryUpdate = (id: string)=>{
    setOpen(true)
    setEdit(id)

  }

  const handleCategoryDelete = async(id: string)=>{
   const response =  await dispatch(deleteCategory(id)).unwrap()
   console.log("response from table", response)
   if(response.data.success){
    toast.success(response.data.message)
   }
  }
  useEffect(()=> {
    dispatch(getAllCategory())
  }, [dispatch])

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.03)]">
      <table className="w-full text-left border-collapse table-fixed">
        
        {/* Table Header: Using Agromart Gradient Accent */}
        <thead>
          <tr className="bg-gradient-to-r from-[#DE9E36] via-[#B3BF00] to-[#4C5200] text-xs font-bold uppercase tracking-wider text-white">
            <th className="py-4 px-6 w-[25%] font-semibold">Category ID</th>
            <th className="py-4 px-6 w-[45%] font-semibold">Category Name</th>
            <th className="py-4 px-6 w-[30%] text-right font-semibold">Actions</th>
          </tr>
        </thead>
        
        {/* Table Body */}
        <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
          {filteredCategoryList && filteredCategoryList?.map((category) => (
            <tr 
              key={category._id} 
              className="hover:bg-[rgba(179,191,0,0.04)] transition-colors duration-150"
            >
              {/* Category ID Column */}
              <td className="py-4 px-6 font-mono text-xs text-gray-500 tracking-tight">
                {category._id}
              </td>
              
              {/* Category Name Column */}
              <td className="py-4 px-6 font-semibold text-[#4C5200]">
                {category.name}
              </td>
              
              {/* Actions Column with Text + Icons Centered */}
              <td className="py-4 px-6 text-right">
                <div className="flex flex-row justify-end items-center space-x-3">
                  
                  {/* Edit Button with Icon and Text */}
                  <button
                  onClick={()=> handleCategoryUpdate(category._id)}
                    className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-lg text-xs font-bold text-[#4C5200] bg-[#B3BF00]/10 hover:bg-[#B3BF00]/20 active:scale-95 transition-all duration-150"
                    title="Edit Category"
                  >
                    <Edit2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Edit</span>
                  </button>
                  
                  {/* Delete Button with Icon and Text */}
                  <button
                  onClick={()=> handleCategoryDelete(category._id)}
                    className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-lg text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 active:scale-95 transition-all duration-150"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Delete</span>
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryTable;