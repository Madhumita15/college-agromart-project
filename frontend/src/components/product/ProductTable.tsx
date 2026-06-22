import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { Pencil, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSeletor } from "../../services/helper/redux";
import { getAllProduct } from "../../store/slices/productSlice";
import { useEffect, useState } from "react";
import ProductTablePagination from "./ProductTablePagination";

const ProductTable = () => {
  const dispatch = useAppDispatch();

  const { productList } = useAppSeletor((state) => state.product);
  const { user } = useAppSeletor((state) => state.auth);
  const [page, setPage] = useState(1);
  // console.log(user?.id)
  console.log("productList", productList)
  const filteredProduct = productList?.filter(
    (product) => product.farmerId === user?.id,
  );
  console.log("filtered product", filteredProduct);

  useEffect(() => {
    dispatch(getAllProduct({ page: page, limit: 5 }));
  }, [dispatch, page]);

  return (
    <div>
      <TableContainer
        component={Paper}
        sx={{
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid rgba(76, 82, 0, 0.12)",
        }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="agromart management table">
          <TableHead>
            <TableRow
              sx={{
                background:
                  "linear-gradient(90deg, #DE9E36 0%, #B3BF00 50%, #4C5200 100%)",
              }}
            >
              <TableCell
                sx={{ color: "white", fontWeight: "bold", fontSize: "15px" }}
              >
                Product Info
              </TableCell>

              <TableCell
                sx={{ color: "white", fontWeight: "bold", fontSize: "15px" }}
              >
                Description
              </TableCell>

              <TableCell
                sx={{ color: "white", fontWeight: "bold", fontSize: "15px" }}
              >
                Category
              </TableCell>

              <TableCell
                sx={{ color: "white", fontWeight: "bold", fontSize: "15px" }}
              >
                Price / Kg
              </TableCell>

              <TableCell
                align="center"
                sx={{ color: "white", fontWeight: "bold", fontSize: "15px" }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody sx={{ backgroundColor: "#fcfdf7" }}>
            {productList?.map((row) => (
              <TableRow
                key={row._id}
                tabIndex={0}
                sx={{
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                  outline: "none",
                  "&:hover": {
                    backgroundColor: "#f3f6d3",
                    transform: "scale(1.005) translateY(-1px)",
                    boxShadow: "0px 4px 15px rgba(76, 82, 0, 0.1)",
                  },
                  "&:focus-visible": {
                    backgroundColor: "#edf1c2",
                    boxShadow: "inset 0 0 0 2px #4C5200",
                  },
                  "&:last-child td, &:last-child th": { border: 0 },
                }}
              >
                <TableCell component="th" scope="row">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "24px",
                        background: "#f0f2da",
                        padding: "6px",
                        borderRadius: "8px",
                      }}
                    >
                      <img src={row.image} alt="image" className="w-9 h-9" />
                    </span>

                    <span style={{ fontWeight: 600, color: "#333" }}>
                      {row.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{row.description.slice(0, 30) + "..."}</TableCell>
                <TableCell>
                  <span
                    style={{
                      backgroundColor: "#e2e7ad",
                      color: "#4C5200",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {row.categoryList?.name}
                  </span>
                </TableCell>

                <TableCell sx={{ fontWeight: "bold", color: "#222" }}>
                  {row.price}/kg
                </TableCell>

                <TableCell align="center">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        minWidth: "auto",
                        padding: "6px 12px",
                        backgroundColor: "#DE9E36",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "8px",
                        boxShadow: "none",
                        "&:hover": {
                          backgroundColor: "#b27712",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <Pencil size={16} style={{ marginRight: "4px" }} />
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        minWidth: "auto",
                        padding: "6px 12px",
                        backgroundColor: "#ef4444",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "8px",
                        boxShadow: "none",
                        "&:hover": {
                          backgroundColor: "#b91c1c",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <Trash2 size={16} style={{ marginRight: "4px" }} />
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className="mt-5">
         <ProductTablePagination page={page} setPage={setPage}/>
      </div>

     
    </div>
  );
};

export default ProductTable;
