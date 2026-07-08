// import { Button } from "@material-ui/core";
// import { DataGrid } from "@material-ui/data-grid";
import Button from "@mui/material/Button";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../styles/styles";
import Loader from "../Layout/Loader";
import { server } from "../../server";
import { toast } from "react-toastify";

const AllCoupons = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [coupouns, setCoupouns] = useState([]);
  const [minAmount, setMinAmout] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [selectedProducts, setSelectedProducts] = useState(null);
  const [value, setValue] = useState(null);
  const { seller } = useSelector((state) => state.seller);
  const { products } = useSelector((state) => state.products);

  const dispatch = useDispatch();
  console.log("Products",products)
  useEffect(() => {
    setIsLoading(true);
    axios
      .get(`${server}/coupon/get-coupon/${seller._id}`, {
        withCredentials: true,
      })
      .then((res) => {
        setIsLoading(false);
        setCoupouns(res.data.couponCodes);
      })
      .catch((error) => {
        setIsLoading(false);
      });
  }, [dispatch]);

  const handleDelete = async (id) => {
    axios
      .delete(`${server}/coupon/delete-coupon/${id}`, { withCredentials: true })
      .then((res) => {
        toast.success("Coupon code deleted succesfully!");
      });
    window.location.reload();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios
      .post(
        `${server}/coupon/create-coupon-code`,
        {
          name,
          minAmount,
          maxAmount,
          selectedProducts,
          value,
          shopId: seller._id,
        },
        { withCredentials: true },
      )
      .then((res) => {
        toast.success("Coupon code created successfully!");
        setOpen(false);
        window.location.reload();
      })
      .catch((error) => {
        toast.error(error.response.data.message);
      });
  };

  const columns = [
    { field: "id", headerName: "Id", minWidth: 150, flex: 0.7 },
    {
      field: "name",
      headerName: "Coupon Code",
      minWidth: 180,
      flex: 1.4,
    },
    {
      field: "price",
      headerName: "Value",
      minWidth: 100,
      flex: 0.6,
    },
    {
      field: "Delete",
      flex: 0.8,
      minWidth: 120,
      headerName: "",
      type: "number",
      sortable: false,
      renderCell: (params) => {
        return (
          <>
             <Button
              onClick={() => handleDelete(params.id)}
              variant="contained"
              size="small"
              sx={{
                minWidth: "40px",
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                backgroundColor: "#EF4444",
                "&:hover": {
                  backgroundColor: "#DC2626",
                },
              }}
            >
              <AiOutlineDelete size={18} color="#fff" />
            </Button>
          </>
        );
      },
    },
  ];

  const row = [];

  coupouns &&
    coupouns.forEach((item) => {
      row.push({
        id: item._id,
        name: item.name,
        price: item.value + " %",
        sold: 10,
      });
    });

  return (
  <>
    {isLoading ? (
      <Loader />
    ) : (
      <div className="w-full px-4 md:px-8 pt-6 mt-8">

        {/* Main Container */}
        <div className="bg-white rounded-2xl shadow-lg p-5">

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">

            <div>
              <h2 className="text-[26px] font-semibold text-gray-800">
                Discount Coupons
              </h2>
              <p className="text-gray-500 text-sm">
                Manage your shop coupon codes
              </p>
            </div>


            <button
              onClick={() => setOpen(true)}
              className="
              px-5 py-3 rounded-xl
              bg-gradient-to-r from-purple-600 to-indigo-600
              text-white font-medium
              shadow-md
              hover:scale-105
              transition-all duration-300
              "
            >
              + Create Coupon Code
            </button>

          </div>


          {/* Data Table */}
          <div className="rounded-xl overflow-hidden border border-gray-100">

            <DataGrid
              rows={row}
              columns={columns}
              pageSize={10}
              disableSelectionOnClick
              autoHeight

              sx={{
                border: 0,

                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#f8fafc",
                  fontSize: "15px",
                  fontWeight: 600,
                },

                "& .MuiDataGrid-cell": {
                  fontSize: "14px",
                },

                "& .MuiDataGrid-row:hover": {
                  backgroundColor: "#f9fafb",
                }
              }}

            />

          </div>


          {/* Create Coupon Modal */}
          {open && (

            <div
              className="
              fixed inset-0
              bg-black/50 backdrop-blur-sm
              z-[20000]
              flex items-center justify-center
              p-4
              "
            >

              <div
                className="
                w-full max-w-[650px]
                max-h-[90vh]
                overflow-y-auto
                bg-white
                rounded-2xl
                shadow-2xl
                p-6
                "
              >


                {/* Close */}
                <div className="flex justify-end">

                  <RxCross1
                    size={25}
                    className="
                    cursor-pointer
                    text-gray-500
                    hover:text-red-500
                    transition
                    "
                    onClick={() => setOpen(false)}
                  />

                </div>



                <h2
                  className="
                  text-center
                  text-[28px]
                  font-semibold
                  text-gray-800
                  mb-8
                  "
                >
                  Create Coupon Code
                </h2>



                <form onSubmit={handleSubmit}>

                  <div className="space-y-5">


                    {/* Coupon Name */}
                    <div>

                      <label className="block mb-2 font-medium text-gray-700">
                        Coupon Name
                        <span className="text-red-500">*</span>
                      </label>


                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        placeholder="Enter coupon name"
                        className="
                        w-full
                        px-4 py-3
                        rounded-xl
                        border border-gray-200
                        outline-none
                        focus:ring-2 focus:ring-purple-400
                        "
                      />

                    </div>




                    {/* Discount */}
                    <div>

                      <label className="block mb-2 font-medium text-gray-700">
                        Discount Percentage
                        <span className="text-red-500">*</span>
                      </label>


                      <input
                        type="number"
                        required
                        value={value}
                        onChange={(e)=>setValue(e.target.value)}
                        placeholder="Example: 20"
                        className="
                        w-full
                        px-4 py-3
                        rounded-xl
                        border border-gray-200
                        outline-none
                        focus:ring-2 focus:ring-purple-400
                        "
                      />

                    </div>




                    {/* Min Max */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                      <input
                        type="number"
                        value={minAmount}
                        onChange={(e)=>setMinAmout(e.target.value)}
                        placeholder="Minimum Amount"
                        className="
                        px-4 py-3
                        rounded-xl
                        border border-gray-200
                        outline-none
                        focus:ring-2 focus:ring-purple-400
                        "
                      />



                      <input
                        type="number"
                        value={maxAmount}
                        onChange={(e)=>setMaxAmount(e.target.value)}
                        placeholder="Maximum Amount"
                        className="
                        px-4 py-3
                        rounded-xl
                        border border-gray-200
                        outline-none
                        focus:ring-2 focus:ring-purple-400
                        "
                      />


                    </div>





                    {/* Product */}
                    <div>


                      <label className="block mb-2 font-medium text-gray-700">
                        Select Product
                      </label>


                      <select
                        value={selectedProducts}
                        onChange={(e)=>setSelectedProducts(e.target.value)}
                        className="
                        w-full
                        px-4 py-3
                        rounded-xl
                        border border-gray-200
                        outline-none
                        focus:ring-2 focus:ring-purple-400
                        "
                      >

                        <option value="">
                          Choose Product
                        </option>


                        {
                          products &&
                          products.map((i)=>(
                            <option
                              key={i.name}
                              value={i.name}
                            >
                              {i.name}
                            </option>
                          ))
                        }

                      </select>


                    </div>





                    {/* Submit */}

                    <button
                      type="submit"
                      className="
                      w-full
                      py-3
                      rounded-xl
                      bg-gradient-to-r
                      from-purple-600
                      to-indigo-600
                      text-white
                      font-semibold
                      hover:opacity-90
                      transition
                      "
                    >
                      Create Coupon
                    </button>


                  </div>


                </form>


              </div>

            </div>

          )}


        </div>

      </div>
    )}
  </>
);
};

export default AllCoupons;
