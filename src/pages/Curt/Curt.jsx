import { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";
import { useNavigate } from "react-router";

const Curt = () => {
  const navigate = useNavigate()
  const { food_list, cartItems, removeFromCart } = useContext(StoreContext);

  return (
    <div className="w-[90%] mx-auto mt-8">
      {/* Cart Header */}
      <div className="grid grid-cols-6 text-center font-semibold text-gray-700 border-b pb-2">
        <p>Image</p>
        <p>Item</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      {/* Cart Items */}
      <div className="mt-4 space-y-4">
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div
                key={item._id}
                className="grid grid-cols-6 items-center text-center bg-white shadow-sm rounded-lg p-3 hover:shadow-md transition-all"
              >
                {/* Image */}
                <div className="flex justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                </div>

                {/* Name */}
                <p className="font-medium text-gray-800">{item.name}</p>

                {/* Price */}
                <p className="text-gray-600">${item.price}</p>

                {/* Quantity */}
                <p className="text-gray-600">{cartItems[item._id]}</p>

                {/* Total */}
                <p className="font-semibold text-blue-700">
                  ${item.price * cartItems[item._id]}
                </p>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  ✕
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Empty Cart Message */}
      {Object.values(cartItems).every((qty) => qty === 0) && (
        <p className="text-center text-gray-500 mt-8 text-lg font-medium">
          Your cart is empty 🛒
        </p>
      )}

      {/* Cart Summary */}
      <div className="mt-8 border-t pt-4 flex justify-end">
        <div className="bg-gray-100 p-4 rounded-lg shadow-md w-full sm:w-1/3">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Summary</h2>
          <p className="text-gray-600">
            Total Items: {Object.values(cartItems).reduce((a, b) => a + b, 0)}
          </p>
          <p className="text-gray-600">
            Total Price: $
            {food_list
              .reduce(
                (total, item) =>
                  total + item.price * (cartItems[item._id] || 0),
                0
              )
              .toFixed(2)}
          </p>
          <button
            onClick={() => navigate("/order")}
            className="mt-4 w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Curt;
