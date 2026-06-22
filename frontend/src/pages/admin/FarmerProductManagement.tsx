import { Plus } from "lucide-react";
import SplitText from "../../components/SplitText";
import ProductDialog from "../../components/product/ProductDialog";
import { useState } from "react";
import ProductTable from "../../components/product/ProductTable";

const FarmerProductManagement = () => {
  const [open, setOpen] = useState(false)
 

  return (
    <div className="flex flex-col">
      <div className="flex justify-between ">
        <div>
          <SplitText
            text="Agent Supply Console"
            className="text-[#4C5200] text-xl font-bold tracking-wide"
            delay={35}
            duration={0.6}
            splitType="chars"
            from={{ opacity: 0, y: 15 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
          />
        </div>
        <div>
          <button onClick={()=> setOpen(true)} className="flex flex-row gap-2 text-lg text-white bg-[#315c2b] p-2 rounded-lg border-2 border-green-800 hover:border-green-900 hover:bg-white hover:text-green-900">
            <Plus /> Add Product
          </button>
        </div>
      </div>
      <ProductDialog open={open} setOpen={setOpen}  />

      <div className="mt-9 mb-5">
        <ProductTable />
      </div>
      
    </div>
  );
};

export default FarmerProductManagement;
