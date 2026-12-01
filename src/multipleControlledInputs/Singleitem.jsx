import React from "react";

const Singleitem = ({name,email,classi,age,DOB}) => {
  const imageId = Math.floor(Math.random() * 1000);

  return (
    <div className="w-72 bg-white shadow-lg rounded-xl overflow-hidden p-4">
      {/* Profile Image */}
      <img
         src={`https://picsum.photos/id/${Math.floor(Math.random()*100)}/300/300`}
        alt="Profile"
        className="w-28 h-28 rounded-full object-cover mx-auto"
      />

      {/* User Details */}
      <div className="text-center mt-4 space-y-3">
        <h2 className="text-xl font-bold">{name}</h2>

        <p className="text-gray-600">{email}</p>

        <p className="text-gray-600">{age}</p>

        <p className="text-gray-600">{DOB}</p>

        <p className="text-gray-600">{classi}</p>
      </div>
    </div>
  );
};

export default Singleitem;
