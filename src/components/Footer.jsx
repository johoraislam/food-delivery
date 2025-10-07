import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-16 bg-gray-900 text-white">
      <div className="flex justify-between gap-8 p-8">
        <div>
          <img src={assets.logo} alt="" />
          <p className="text-sm max-w-md mt-3">
            Delicious meals delivered to your doorstep — fast, fresh, and
            flavorful. Order now and enjoy your favorite food anytime, anywhere!
          </p>
          <div className="flex gap-4 mt-2">
            <img className="bg-blue-500 rounded-full" src={assets.facebook_icon} alt="" />
            <img className="bg-blue-500 rounded-full" src={assets.twitter_icon} alt="" />
            <img className="bg-blue-500 rounded-full" src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Company</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Contact</h3>
          <ul>
            <li>Help & Support</li>
            <li>Foody@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="text-center text-sm">© 2023 Foody. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
