import bgImg from "../../public/header_img.png";

const Header = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bgImg})` }}
      className="bg-cover bg-center h-[60vh] sm:h-[50vh] md:h-[40vw] 
                 p-6 sm:p-10 md:p-16 lg:p-20 text-white rounded-2xl 
                 my-3 relative flex items-center"
    >
      <div
        className="absolute md:static bottom-6 left-6 md:left-12 
                   w-[90%] sm:w-3/4 md:w-1/2 space-y-4 animate-fade-in"
      >
        <h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                     xl:text-7xl font-bold font-sans leading-tight"
        >
          Order your favorite food
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl">
          Choose from a variety of cuisines and enjoy a delicious meal delivered to your door.
        </p>
        <button
          className="bg-white text-orange-500 hover:bg-orange-500 
                     hover:text-white transition-colors duration-500 
                     py-2 px-5 rounded font-medium text-sm sm:text-base"
        >
          View Menu
        </button>
      </div>
    </div>
  );
};

export default Header;
