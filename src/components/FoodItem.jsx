import { useContext,} from "react";
import { assets } from "../assets/assets";
import { StoreContext } from "../Context/StoreContext";

const FoodItem = ({ food }) => {
  const { _id, name, image, price, description, } = food;
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);
  return (
    <div className="flex flex-col justify-center items-center hover:scale-105 duration-300 cursor-pointer">
      <div>
        <img className="rounded-tl-2xl  mb-2 rounded-tr-2xl w-full" src={image} alt={name} />
        {cartItems[_id] > 0 ? <div className="flex items-center gap-3">
            <button onClick={() => removeFromCart(_id)} className="bg-red-500 text-white px-2 rounded-md">-</button>
            <span>{cartItems[_id]}</span>
            <button onClick={() => addToCart(_id, 1)} className="bg-red-500 text-white px-2 rounded-md">+</button>
          </div> : <button onClick={() => addToCart(_id, 1)} className="bg-red-500 text-white px-4 py-1 rounded-md">Add</button>}
      </div>
      <div className="p-2 bg-white w-full rounded-bl-2xl rounded-br-2xl shadow-lg">
        <div className="flex justify-between items-center p-2">
          <h3>{name}</h3>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="text-xs text-stone-500">{description}</p>
        <p className="font-bold text-xl text-red-400">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
