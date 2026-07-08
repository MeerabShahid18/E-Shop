import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { backend_url, server } from "../../server";
import { AiOutlineCamera } from "react-icons/ai";
import styles from "../../styles/styles";
import axios from "axios";
import { loadSeller } from "../../redux/actions/user";
import { toast } from "react-toastify";

const ShopSettings = () => {
  const { seller } = useSelector((state) => state.seller);
  const [avatar, setAvatar] = useState();
  const [name, setName] = useState(seller && seller.name);
  const [description, setDescription] = useState(
    seller && seller.description ? seller.description : ""
  );
  const [address, setAddress] = useState(seller && seller.address);
  const [phoneNumber, setPhoneNumber] = useState(seller && seller.phoneNumber);
  const [zipCode, setZipcode] = useState(seller && seller.zipCode);

  const dispatch = useDispatch();

  const handleImage = async (e) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatar(reader.result);
        axios
          .put(
            `${server}/shop/update-shop-avatar`,
            { avatar: reader.result },
            {
              withCredentials: true,
            }
          )
          .then((res) => {
            dispatch(loadSeller());
            toast.success("Avatar updated successfully!");
          })
          .catch((error) => {
            toast.error(error.response.data.message);
          });
      }
    };

    reader.readAsDataURL(e.target.files[0]);
  };

  const updateHandler = async (e) => {
    e.preventDefault();

    await axios
      .put(
        `${server}/shop/update-seller-info`,
        {
          name,
          address,
          zipCode,
          phoneNumber,
          description,
        },
        { withCredentials: true }
      )
      .then((res) => {
        toast.success("Shop info updated succesfully!");
        dispatch(loadSeller());
      })
      .catch((error) => {
        toast.error(error.response.data.message);
      });
  };

  return (
  <div className="w-full min-h-screen px-4 md:px-8 py-8">

    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">


      {/* Header */}
      <div className="mb-8 text-center">

        <h2 className="text-[28px] font-semibold text-gray-800">
          Shop Settings
        </h2>

        <p className="text-gray-500 mt-2">
          Update your shop profile information
        </p>

      </div>




      {/* Profile Image */}

      <div className="flex justify-center mb-8">

        <div className="relative">

          <img
            src={avatar ? avatar : `${seller.avatar?.url}`}
            alt=""
            className="
            w-[170px]
            h-[170px]
            rounded-full
            object-cover
            border-4
            border-white
            shadow-lg
            "
          />


          <div
            className="
            absolute
            bottom-3
            right-3
            w-[42px]
            h-[42px]
            rounded-full
            bg-gradient-to-r
            from-purple-600
            to-indigo-600
            flex
            items-center
            justify-center
            cursor-pointer
            shadow-md
            hover:scale-110
            transition
            "
          >

            <input
              type="file"
              id="image"
              className="hidden"
              onChange={handleImage}
            />


            <label
              htmlFor="image"
              className="cursor-pointer text-white"
            >
              <AiOutlineCamera size={22}/>
            </label>

          </div>


        </div>


      </div>





      {/* Form */}

      <form
        onSubmit={updateHandler}
        className="flex flex-col items-center"
      >


        <div className="w-full md:w-[80%] space-y-5">



          {/* Shop Name */}

          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Shop Name
            </label>


            <input
              type="text"
              placeholder={seller.name}
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              outline-none
              focus:ring-2
              focus:ring-purple-400
              "
              required
            />

          </div>





          {/* Description */}

          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Shop Description
            </label>


            <input
              type="text"
              placeholder={
                seller?.description
                ? seller.description
                : "Enter your shop description"
              }
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
              className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              outline-none
              focus:ring-2
              focus:ring-purple-400
              "
            />


          </div>





          {/* Address */}

          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Shop Address
            </label>


            <input
              type="text"
              placeholder={seller?.address}
              value={address}
              onChange={(e)=>setAddress(e.target.value)}
              className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              outline-none
              focus:ring-2
              focus:ring-purple-400
              "
              required
            />


          </div>





          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Shop Phone Number
            </label>


            <input
              type="number"
              placeholder={seller?.phoneNumber}
              value={phoneNumber}
              onChange={(e)=>setPhoneNumber(e.target.value)}
              className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              outline-none
              focus:ring-2
              focus:ring-purple-400
              "
              required
            />


          </div>





          {/* Zip Code */}

          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Shop Zip Code
            </label>


            <input
              type="number"
              placeholder={seller?.zipCode}
              value={zipCode}
              onChange={(e)=>setZipcode(e.target.value)}
              className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-gray-200
              outline-none
              focus:ring-2
              focus:ring-purple-400
              "
              required
            />


          </div>





          {/* Button */}

          <button
            type="submit"
            className="
            w-full
            py-3
            mt-4
            rounded-xl
            bg-gradient-to-r
            from-purple-600
            to-indigo-600
            text-white
            font-semibold
            shadow-md
            hover:opacity-90
            transition
            "
          >
            Update Shop
          </button>



        </div>


      </form>



    </div>


  </div>
);
};

export default ShopSettings;