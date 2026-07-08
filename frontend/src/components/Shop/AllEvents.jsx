// import { Button } from "@material-ui/core";
// import { DataGrid } from "@material-ui/data-grid";
import Button from "@mui/material/Button";
import { DataGrid } from "@mui/x-data-grid";
import React, { useEffect } from "react";
import { AiOutlineDelete, AiOutlineEye } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { deleteEvent, getAllEventsShop } from "../../redux/actions/event";
import Loader from "../Layout/Loader";

const AllEvents = () => {
  const { events, isLoading } = useSelector((state) => state.events);
  const { seller } = useSelector((state) => state.seller);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllEventsShop(seller._id));
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteEvent(id));
    window.location.reload();
  };

  const columns = [
    { field: "id", headerName: "Product Id", minWidth: 150, flex: 0.7 },
    {
      field: "name",
      headerName: "Name",
      minWidth: 180,
      flex: 1.4,
    },
    {
      field: "price",
      headerName: "Price",
      minWidth: 100,
      flex: 0.6,
    },
    {
      field: "Stock",
      headerName: "Stock",
      type: "number",
      minWidth: 80,
      flex: 0.5,
    },

    {
      field: "sold",
      headerName: "Sold out",
      type: "number",
      minWidth: 130,
      flex: 0.6,
    },
    {
      field: "Preview",
      flex: 0.8,
      minWidth: 100,
      headerName: "",
      type: "number",
      sortable: false,
      renderCell: (params) => {
        const d = params.row.name;
        const product_name = d.replace(/\s+/g, "-");
        return (
          <>
            <Link to={`/product/${product_name}`}>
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
                <AiOutlineEye size={18} color="#fff" />
              </Button>
            </Link>
          </>
        );
      },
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

  events &&
    events.forEach((item) => {
      row.push({
        id: item._id,
        name: item.name,
        price: "US$ " + item.discountPrice,
        Stock: item.stock,
        sold: item.sold_out,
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
              <h1 className="text-3xl font-bold text-gray-800">All Events</h1>

              <p className="text-gray-500 mt-1">
                Manage all promotional events running in your shop.
              </p>
            </div>

            <div className="mt-4 md:mt-0">
              <span className="px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-semibold">
                {events ? events.length : 0} Events
              </span>
            </div>
          </div>

          {/* Events Table */}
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
                  color: "#ffffff",
                  fontSize: "15px",
                  fontWeight: "700",
                },

                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: "700",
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

export default AllEvents;
