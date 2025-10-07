import { assets } from "../assets/assets"

const AppDownload = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-8">
      <h2 className="text-2xl font-semibold">Download Our App</h2>
      <p className="mt-2">Get the best food delivery experience at your fingertips!</p>
      <div className="mt-4 flex gap-4">
        <img className="w-[150px]" src={assets.app_store} alt="Download on the App Store" />
        <img className="w-[150px]" src={assets.play_store} alt="Get it on Google Play" />
      </div>
    </div>
  )
}

export default AppDownload