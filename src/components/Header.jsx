import bgImg from "../../public/header_img.png"

const Header = () => {
  return (
    <div style={{ backgroundImage: `url(${bgImg})` }} className="bg-cover  bg-center h-[34vw] object-fit p-20 text-white rounded-2xl my-3 relative">
       <div className="absolute items-start w-1/2 animate-fade-in bottom-1/10 space-y-4">
        <h2 className="text-7xl font-bold font-sans">Order your favorite food</h2>
        <p>Choose from a variety of cuisines and enjoy a delicious meal delivered to your door.</p>
        <button className="bg-white text-orange-500 hover:bg-orange-500 hover:text-white transition-colors duration-500 py-2 px-4 rounded">View Menu</button>
       </div>
    </div>
  )
}

export default Header