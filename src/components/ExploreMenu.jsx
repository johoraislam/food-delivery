import { menu_list } from "../assets/assets"

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="flex flex-col  my-10 space-y-4">
        <h1 className="text-4xl font-bold text-stone-600">Explore Our Menu</h1>
        <p>Discover a variety of delicious dishes crafted by our expert chefs.</p>
        <div className="flex gap-6 overflow-x-auto ">
            {menu_list.map((item, index) => (
                <div onClick={() => setCategory(prev=>prev===item.menu_name ? "All" : item.menu_name)} className=" flex flex-col my-3 hover:scale-90 scroll-auto transition-transform duration-300 justify-center items-center" key={index}>
                    <img className={category === item.menu_name ? "ring-2 rounded-full p-2 ring-blue-500" : ""} src={item.menu_image} alt={item.title} />
                    <p className={category === item.menu_name ? "font-bold text-blue-500 animate-fade-line" : ""}>{item.menu_name}</p>
                </div>
            ))}
        </div>
        <hr className="my-4 border-t-2 border-stone-400 animate-fade-line" />
    </div>
  )
}

export default ExploreMenu