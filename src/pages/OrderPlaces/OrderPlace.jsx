import { useContext, useState } from "react";
import { StoreContext } from "../../Context/StoreContext";

const OrderPlace = () => {
  const { food_list, cartItems } = useContext(StoreContext);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate total price
  const totalPrice = food_list
    .reduce((total, item) => total + item.price * (cartItems[item._id] || 0), 0)
    .toFixed(2);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "cash",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill all the fields before placing the order.");
      return;
    }
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="w-[90%] mx-auto mt-10 text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">✅ Order Placed Successfully!</h2>
        <p className="text-gray-700 mb-4">
          Thank you, <span className="font-semibold">{formData.name}</span>!
          <br />
          Your order will be delivered soon to:
          <br />
          <span className="font-medium">{formData.address}</span>
        </p>
        <p className="text-gray-600 mb-2">Payment Method: {formData.payment}</p>
        <p className="text-gray-800 font-semibold">Total: ${totalPrice}</p>
      </div>
    );
  }

  return (
    <div className="w-[90%] mx-auto mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">🧾 Place Your Order</h2>

      {/* Order Form */}
      <form
        onSubmit={handlePlaceOrder}
        className="bg-white p-6 rounded-lg shadow-md space-y-4 max-w-md mx-auto"
      >
        <div>
          <label className="block font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Payment Method</label>
          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="cash">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
            <option value="bkash">bKash/Nagad</option>
          </select>
        </div>

        <div className="border-t pt-4">
          <p className="text-gray-700 mb-2">
            <span className="font-medium">Total Price:</span> ${totalPrice}
          </p>
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderPlace;
