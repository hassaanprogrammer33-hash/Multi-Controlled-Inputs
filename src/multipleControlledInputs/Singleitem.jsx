
import React from 'react';

const Singleitem = ({name,email,classi,age,DOB}) => {
  return (
    <div className="w-[90%] max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-200">

      {/* Student Image */}
      <div className="h-52 w-full overflow-hidden">
        <img
           src={`https://picsum.photos/id/${Math.floor(Math.random()*100)}/510/300`}
          alt="Student"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Student Information */}
      <div className="p-6">

        <h2 className="mb-5 text-xl font-bold text-gray-800">
          Student Information
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="font-semibold text-gray-800">{name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="font-semibold text-gray-800">{email}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Class</span>
            <span className="font-semibold text-gray-800">{classi}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Date of Birth</span>
            <span className="font-semibold text-gray-800">{DOB}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Age</span>
            <span className="font-semibold text-gray-800">{age}</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Singleitem;
