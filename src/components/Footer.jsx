import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-16 bg-gray-900 text-white">
      <div
        className="flex flex-col sm:flex-row justify-between 
                   gap-10 sm:gap-8 p-8 sm:p-10 lg:p-16 text-center sm:text-left"
      >
        {/* Logo + About */}
        <div className="flex-1">
          <img src={assets.logo} alt="Foody Logo" className="mx-auto sm:mx-0 w-28 sm:w-32" />
          <p className="text-sm max-w-md mt-4 mx-auto sm:mx-0 leading-relaxed">
            Delicious meals delivered to your doorstep — fast, fresh, and flavorful.  
            Order now and enjoy your favorite food anytime, anywhere!
          </p>
          <div className="flex justify-center sm:justify-start gap-4 mt-4">
            <img
              className="bg-blue-500 hover:bg-blue-600 transition p-2 rounded-full w-8 h-8 cursor-pointer"
              src={assets.facebook_icon}
              alt="Facebook"
            />
            <img
              className="bg-blue-500 hover:bg-blue-600 transition p-2 rounded-full w-8 h-8 cursor-pointer"
              src={assets.twitter_icon}
              alt="Twitter"
            />
            <img
              className="bg-blue-500 hover:bg-blue-600 transition p-2 rounded-full w-8 h-8 cursor-pointer"
              src={assets.linkedin_icon}
              alt="LinkedIn"
            />
          </div>
        </div>

        {/* Company Section */}
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Delivery</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Help & Support</li>
            <li className="hover:text-white cursor-pointer">Foody@gmail.com</li>
          </ul>
        </div>
      </div>

      <hr className="border-gray-700" />

      <p className="text-center text-xs sm:text-sm py-4 text-gray-400">
        © 2023 <span className="text-white font-medium">Foody</span>. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
