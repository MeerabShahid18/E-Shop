import { Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Loader from "../Layout/Loader";
import { getAllOrdersOfShop } from "../../redux/actions/order";
import { AiOutlineArrowRight } from "react-icons/ai";

const AllOrders = () => {
  const { orders, isLoading } = useSelector((state) => state.order);
  const { seller } = useSelector((state) => state.seller);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllOrdersOfShop(seller._id));
  }, [dispatch]);

  const columns = [
    { field: "id", headerName: "Order ID", minWidth: 150, flex: 0.7 },

    {
      field: "status",
      headerName: "Status",
      minWidth: 130,
      flex: 0.7,
      cellClassName: (params) => {
        return params.row.status === "Delivered" ? "greenColor" : "redColor";
      },
    },
    {
      field: "itemsQty",
      headerName: "Items Qty",
      type: "number",
      minWidth: 130,
      flex: 0.7,
    },

    {
      field: "total",
      headerName: "Total",
      type: "number",
      minWidth: 130,
      flex: 0.8,
    },

    {
      field: " ",
      flex: 1,
      minWidth: 150,
      headerName: "",
      type: "number",
      sortable: false,
      renderCell: (params) => {
        return (
          <>
            <Link to={`/order/${params.id}`}>
              <Button
                variant="contained"
                size="small"
                sx={{
                  minWidth: "40px",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "#7C3AED",
                  "&:hover": {
                    backgroundColor: "#6D28D9",
                  },
                }}
              >
                <AiOutlineArrowRight size={18} color="#fff" />
              </Button>
            </Link>
          </>
        );
      },
    },
  ];

  const row = [];

  orders &&
    orders.forEach((item) => {
      row.push({
        id: item._id,
        itemsQty: item.cart.length,
        total: "US$ " + item.totalPrice,
        status: item.status,
      });
    });

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="w-full p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">All Orders</h1>

              <p className="text-gray-500 mt-1">
                Manage and track all customer orders.
              </p>
            </div>

            <div className="mt-4 md:mt-0">
              <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold">
                {orders ? orders.length : 0} Orders
              </span>
            </div>
          </div>

          {/* DataGrid Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden p-4">
            <DataGrid
              rows={row}
              columns={columns}
              pageSize={10}
              disableSelectionOnClick
              autoHeight
              sx={{
                border: "none",

                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#7C3AED",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: "bold",
                },

                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: "700",
                },

                "& .MuiDataGrid-row": {
                  transition: "0.2s",
                },

                "& .MuiDataGrid-row:hover": {
                  backgroundColor: "#F5F3FF",
                },

                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #F3F4F6",
                },

                "& .MuiDataGrid-footerContainer": {
                  borderTop: "1px solid #E5E7EB",
                },

                "& .MuiDataGrid-columnSeparator": {
                  display: "none",
                },
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AllOrders;
