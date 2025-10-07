import { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import FoodItem from "./FoodItem";

const FoodDisplay = ({ category }) => {
    const { food_list } = useContext(StoreContext);
  return (
    <div>
        <h2 className="text-4xl font-bold text-red-700 animate-fade-in">Top Dishes near you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-4">
            {
                food_list.map((food, index) => {
                    if(category === "All" || food.category === category) {
                      return <FoodItem key={index} food={food} />
                    }
                })
            }
        </div>
    </div>
  )
}

export default FoodDisplay