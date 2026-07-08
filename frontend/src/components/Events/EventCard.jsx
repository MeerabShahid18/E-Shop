import styles from "../../styles/styles";
import CountDown from "./CountDown";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "../../redux/actions/cart";
import { toast } from "react-toastify";

const EventCard = ({ active, data }) => {
  const { cart } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  console.log("Products id ", data._id);
  const id = data._id;
  const addToCartHandler = (data) => {
    const isItemExists = cart && cart.find((i) => i._id === data._id);
    if (isItemExists) {
      toast.error("Item already in cart!");
    } else {
      if (data.stock < 1) {
        toast.error("Product stock limited!");
      } else {
        const cartData = { ...data, qty: 1 };
        dispatch(addTocart(cartData));
        toast.success("Item added to cart successfully!");
      }
    }
  };
  return (
  <div
    className={`w-full bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
      active ? "" : "mb-10"
    } lg:flex`}
  >
    {/* Product Image */}
    <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-6">
      <img
        src={data.images[0]?.url}
        alt={data.name}
        className="w-full max-w-sm h-72 sm:h-80 object-contain transition-transform duration-300 hover:scale-105"
      />
    </div>

    {/* Product Details */}
    <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-between">
      <div>
        <h2
          className={`${styles.productTitle} text-2xl md:text-3xl font-bold text-gray-800 mb-4`}
        >
          {data.name}
        </h2>

        <p className="text-gray-600 leading-7 text-sm md:text-base mb-6">
          {data.description}
        </p>

        {/* Price */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <div className="flex items-center gap-3">
            <h5 className="text-gray-400 text-lg line-through">
              ${data.originalPrice}
            </h5>

            <h5 className="text-3xl font-bold text-purple-700">
              ${data.discountPrice}
            </h5>
          </div>

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
            {data.sold_out} Sold
          </span>
        </div>

        {/* Countdown */}
        <div className="mb-8">
          <CountDown data={data} />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to={`/product/${id}?isEvent=true`}
          className="w-full sm:w-auto"
        >
          <button
            className="w-full sm:w-44 h-12 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition duration-300 shadow-md hover:shadow-lg"
          >
            See Details
          </button>
        </Link>

        <button
          onClick={() => addToCartHandler(data)}
          className="w-full sm:w-44 h-12 rounded-lg bg-gray-900 hover:bg-black text-white font-semibold transition duration-300 shadow-md hover:shadow-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);
};

export default EventCard;
