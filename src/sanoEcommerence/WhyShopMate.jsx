import {
  MdLocalShipping,
  MdVerifiedUser,
  MdSupportAgent,
} from "react-icons/md";

const WhyShopMate = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-green-100 w-full my-3 p-6 md:p-10 rounded-2xl">

      {/* First Column */}
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-bold text-gray-900">
          Why ShopMate?
        </h1>
        <p className="text-sm text-gray-700 mt-1">
          Your trusted online shopping partner
        </p>
      </div>

      {/* Vertical Line */}
      <div className="hidden md:block h-16 border-l border-green-600"></div>

      {/* Second Column */}
      <div className="flex items-center gap-4">
        <MdLocalShipping className="text-4xl text-green-700" />

        <div>
          <h1 className="font-bold text-lg text-gray-900">
            Free Shipping
          </h1>
          <p className="text-sm text-gray-700">
            On orders over $50
          </p>
        </div>
      </div>

      {/* Vertical Line */}
      <div className="hidden md:block h-16 border-l border-green-600"></div>

      {/* Third Column */}
      <div className="flex items-center gap-4">
        <MdVerifiedUser className="text-4xl text-green-700" />

        <div>
          <h1 className="font-bold text-lg text-gray-900">
            Secure Payments
          </h1>
          <p className="text-sm text-gray-700">
            100% secure checkout
          </p>
        </div>
      </div>

      {/* Vertical Line */}
      <div className="hidden md:block h-16 border-l border-green-600/50"></div>

      {/* Fourth Column */}
      <div className="flex items-center gap-4">
        <MdSupportAgent className="text-4xl text-green-700" />

        <div>
          <h1 className="font-bold text-lg text-gray-900">
            24/7 Customer Support
          </h1>
          <p className="text-sm text-gray-700">
            We're always here to help
          </p>
        </div>
      </div>

    </div>
  );
};

export default WhyShopMate;