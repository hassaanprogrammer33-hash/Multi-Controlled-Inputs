
import React from "react";

const Singleitem = ({name,email,classi,age,DOB}) => {
  const imageId = Math.floor(Math.random() * 1000);

  return (
    <div className="group w-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-100">

      {/* Profile Header */}
      <div className="h-24 bg-gradient-to-r from-indigo-600 to-violet-500 relative">
        <div className="absolute inset-0 opacity-10 bg-white"></div>
      </div>

      {/* Profile Image */}
      <div className="relative -mt-12 flex justify-center">
        <img
          src={`https://picsum.photos/id/${Math.floor(Math.random()*100)}/300/300`}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md bg-white"
        />
      </div>

      {/* User Details */}
      <div className="text-center px-4 pt-4 pb-6">

        <h2 className="text-lg font-bold text-slate-800 break-words">
          {name}
        </h2>

        <p className="text-sm text-slate-500 mt-1 break-all">
          {email}
        </p>

        <div className="mt-5 space-y-3 text-left">

          <div className="flex justify-between items-center gap-2 border-b border-slate-100 pb-2">
            <span className="text-sm text-slate-500">Age</span>
            <span className="text-sm font-semibold text-slate-800">{age}</span>
          </div>

          <div className="flex justify-between items-center gap-2 border-b border-slate-100 pb-2">
            <span className="text-sm text-slate-500">Date of Birth</span>
            <span className="text-sm font-semibold text-slate-800">{DOB}</span>
          </div>

          <div className="flex justify-between items-center gap-2">
            <span className="text-sm text-slate-500">Class</span>
            <span className="text-sm font-semibold text-indigo-600">{classi}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Singleitem;
