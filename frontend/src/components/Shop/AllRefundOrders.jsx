// import { Button } from "@material-ui/core";
// import { DataGrid } from "@material-ui/data-grid";
import Button from "@mui/material/Button";
import { DataGrid } from "@mui/x-data-grid";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Loader from "../Layout/Loader";
import { getAllOrdersOfShop } from "../../redux/actions/order";
import { AiOutlineArrowRight } from "react-icons/ai";

const AllRefundOrders = () => {
  const { orders, isLoading } = useSelector((state) => state.order);
  const { seller } = useSelector((state) => state.seller);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllOrdersOfShop(seller._id));
  }, [dispatch]);

  const refundOrders =
    orders &&
    orders.filter(
      (item) =>
        item.status === "Processing refund" || item.status === "Refund Success",
    );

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
                sx={{
                  minWidth: "35px",
                  height: "35px",
                  borderRadius: "50%",
                  backgroundColor: "#f1f5f9",
                  color: "#4f46e5",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#4f46e5",
                    color: "#fff",
                  },
                }}
              >
                <AiOutlineArrowRight size={20} />
              </Button>
            </Link>
          </>
        );
      },
    },
  ];

  const row = [];

  refundOrders &&
    refundOrders.forEach((item) => {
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
        <div className="w-full px-4 md:px-8 pt-6 mt-8">
          <div className="bg-white rounded-2xl shadow-lg p-5">
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-[26px] font-semibold text-gray-800">
                Refund Requests
              </h2>

              <p className="text-sm text-gray-500">
                Manage and review customer refund requests
              </p>
            </div>

            {/* Table */}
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
                  },

                  "& .MuiDataGrid-footerContainer": {
                    borderTop: "1px solid #f1f5f9",
                  },
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AllRefundOrders;
