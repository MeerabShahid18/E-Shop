import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { BsCartPlus } from "react-icons/bs";
import styles from "../../styles/styles";
import { AiOutlineHeart } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../../redux/actions/wishlist";
import { addTocart } from "../../redux/actions/cart";

const Wishlist = ({ setOpenWishlist }) => {
  const { wishlist } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  const removeFromWishlistHandler = (data) => {
    dispatch(removeFromWishlist(data));
  };

  const addToCartHandler = (data) => {
    const newData = {...data, qty:1};
    dispatch(addTocart(newData));
    setOpenWishlist(false);
  }

  return (
    <div className="fixed top-0 left-0 w-full bg-[#0000004b] h-screen z-10">
      <div className="fixed top-0 right-0 h-full w-[80%] overflow-y-scroll md:w-[25%] bg-white flex flex-col justify-between shadow-sm">
        {wishlist && wishlist.length === 0 ? (
          <div className="w-full h-screen flex items-center justify-center">
            <div className="flex w-full justify-end pt-5 pr-5 fixed top-3 right-3">
              <RxCross1
                size={25}
                className="cursor-pointer"
                onClick={() => setOpenWishlist(false)}
              />
            </div>
            <h5>Wishlist Items is empty!</h5>
          </div>
        ) : (
          <>
            <div>
              <div className="flex w-full justify-end pt-5 pr-5">
                <RxCross1
                  size={25}
                  className="cursor-pointer"
                  onClick={() => setOpenWishlist(false)}
                />
              </div>
              {/* Item length */}
              <div className={`${styles.noramlFlex} p-4`}>
                <AiOutlineHeart size={25} />
                <h5 className="pl-2 text-[20px] font-[500]">
                  {wishlist && wishlist.length} items
                </h5>
              </div>

              {/* cart Single Items */}
              <br />
              <div className="w-full border-t">
                {wishlist &&
                  wishlist.map((i, index) => (
                    <CartSingle key={index} data={i} removeFromWishlistHandler={removeFromWishlistHandler} addToCartHandler={addToCartHandler} />
                  ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const CartSingle = ({ data, removeFromWishlistHandler, addToCartHandler }) => {
  const [value] = useState(1);
  const totalPrice = data.discountPrice * value;

  return (
    <div className="border-b border-gray-200 p-4 hover:bg-gray-50 transition">
      <div className="flex items-start gap-4">

        {/* Remove Icon */}
        <RxCross1
          className="cursor-pointer text-gray-500 hover:text-red-500 transition mt-1"
          size={18}
          onClick={() => removeFromWishlistHandler(data)}
        />

        {/* Product Image */}
        <img
          src={data?.images[0]?.url}
          alt={data.name}
          className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-md border border-gray-200 bg-white"
        />

        {/* Product Details */}
        <div className="flex-1 flex justify-between items-center">

          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <h1 className="text-sm md:text-base font-medium text-gray-800 leading-5">
              {data.name}
            </h1>

            <h4 className="mt-2 text-lg font-bold text-red-600">
              US${totalPrice}
            </h4>
          </div>

          {/* Right Side */}
          <div className="flex items-center">
            <BsCartPlus
              size={24}
              title="Add to cart"
              className="cursor-pointer text-gray-700 hover:text-purple-600 transition"
              onClick={() => addToCartHandler(data)}
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Wishlist;