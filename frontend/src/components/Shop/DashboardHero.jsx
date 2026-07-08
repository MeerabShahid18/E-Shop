import React, { useEffect, useState } from "react";
import { AiOutlineArrowRight, AiOutlineMoneyCollect } from "react-icons/ai";
import styles from "../../styles/styles";
import { Link } from "react-router-dom";
import { MdBorderClear } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersOfShop } from "../../redux/actions/order";
import { getAllProductsShop } from "../../redux/actions/product";
// import { Button } from "@material-ui/core";
// import { DataGrid } from "@material-ui/data-grid";
import Button from "@mui/material/Button";
import { DataGrid } from "@mui/x-data-grid";

const DashboardHero = () => {
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.order);
  const { seller } = useSelector((state) => state.seller);
  const { products } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getAllOrdersOfShop(seller._id));
    dispatch(getAllProductsShop(seller._id));
  }, [dispatch]);

  const availableBalance = seller?.availableBalance.toFixed(2);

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
            <Link to={`/dashboard/order/${params.id}`}>
              <Button>
                <AiOutlineArrowRight size={20} />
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
        itemsQty: item.cart.reduce((acc, item) => acc + item.qty, 0),
        total: "US$ " + item.totalPrice,
        status: item.status,
      });
    });
  return (
    <div className="w-full p-8">
      <h3 className="text-[22px] font-Poppins pb-2">Overview</h3>
      <div className="w-full block md:flex items-center justify-between">
        {/* <div className="w-full mb-4 md:w-[30%] min-h-[20vh] bg-white shadow rounded px-2 py-5">
          <div className="flex items-center">
            <AiOutlineMoneyCollect
              size={30}
              className="mr-2"
              fill="#00000085"
            />
            <h3
              className={`${styles.productTitle} !text-[18px] leading-5 !font-[400] text-[#00000085]`}
            >
              Account Balance{" "}
              <span className="text-[16px]">(with 10% service charge)</span>
            </h3>
          </div>
          <h5 className="pt-2 pl-[36px] text-[22px] font-[500]">
            ${availableBalance}
          </h5>
          <Link to="/dashboard-withdraw-money">
            <h5 className="pt-4 pl-[2] text-[#077f9c]">Withdraw Money</h5>
          </Link>
        </div> */}

        <div className="w-full md:w-[32%] mb-5">
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-6 h-full">
            {/* Top */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Account Balance
                </p>
                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  ${availableBalance}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">
                <AiOutlineMoneyCollect size={28} className="text-purple-700" />
              </div>
            </div>

            {/* Service Charge */}
            <div className="mt-4">
              <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                10% Service Charge Included
              </span>
            </div>

            {/* Button */}
            <Link to="/dashboard-withdraw-money">
              <button className="mt-6 w-full rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 transition-all duration-300">
                Withdraw Money
              </button>
            </Link>
          </div>
        </div>
        <div className="w-full md:w-[32%] mb-5">
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-6 h-full">
            {/* Top */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Orders
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {orders ? orders.length : 0}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                <MdBorderClear size={28} className="text-blue-600" />
              </div>
            </div>

            {/* Small Badge */}
            <div className="mt-4">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                All Customer Orders
              </span>
            </div>

            {/* Button */}
            <Link to="/dashboard-orders">
              <button className="mt-6 w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 transition-all duration-300">
                View Orders
              </button>
            </Link>
          </div>
        </div>

        <div className="w-full md:w-[32%] mb-5">
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-6 h-full">
            {/* Top */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Products
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {products ? products.length : 0}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                <AiOutlineMoneyCollect size={28} className="text-green-600" />
              </div>
            </div>

            {/* Badge */}
            <div className="mt-4">
              <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                Active Products
              </span>
            </div>

            {/* Button */}
            <Link to="/dashboard-products">
              <button className="mt-6 w-full rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold py-3 transition-all duration-300">
                View Products
              </button>
            </Link>
          </div>
        </div>
      </div>
      <br />
      {/* Latest Orders */}
<div className="mt-8">
  {/* Section Header */}
  <div className="flex items-center justify-between mb-5">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Latest Orders
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        Track and manage your recent customer orders.
      </p>
    </div>

    <div className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">
      {orders ? orders.length : 0} Orders
    </div>
  </div>

  {/* Data Table */}
  <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden p-3">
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
          color: "#ffffff",
          fontSize: "15px",
          fontWeight: "bold",
        },
        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight: "600",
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
      }}
    />
  </div>
</div>
    </div>
  );
};

export default DashboardHero;
