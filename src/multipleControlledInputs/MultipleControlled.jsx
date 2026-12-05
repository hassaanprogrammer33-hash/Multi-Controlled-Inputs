import React, { useState } from "react";
import Singleitem from "./Singleitem";

import { FocusCards } from "../components/ui/focus-cards.jsx";

const MultipleControlled = () => {
  const [formfields, setformField] = useState({
    name: "",
    email: "",
    age: "",
    classi: "",
    DOB: "",
  });

  // Destructuring
  const { name, email, age, classi, DOB } = formfields;

  const [data, setData] = useState([]);

  const handleclick = (e) => {
    e.preventDefault();
    setData([...data, formfields]);

    setformField({
      name: "",
      email: "",
      age: "",
      classi: "",
      DOB: "",
    });
  };

  const handleChange = (e) => {
    setformField({
      ...formfields,
      [e.target.name]: e.target.value,
    });
  };

 
  return (
    <>
      <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-4">
              React Application
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              Student Registration
            </h1>

            <p className="text-slate-500 mt-3 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Enter student information using multiple controlled inputs and
              generate professional student profile cards.
            </p>
          </div>

          {/* Form */}
          <div className="bg-white border border-slate-200 shadow-xl shadow-slate-200/60 rounded-2xl p-5 sm:p-8 lg:p-10">
            <div className="mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                Student Information
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Fill in the details below to create a student profile.
              </p>
            </div>

            <form action="">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    value={name}
                    onChange={handleChange}
                    name="name"
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="e.g. Ali Ahmed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    value={email}
                    onChange={handleChange}
                    name="email"
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="e.g. ali@gmail.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="age"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Age
                  </label>
                  <input
                    id="age"
                    value={age}
                    onChange={handleChange}
                    name="age"
                    type="number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="e.g. 18"
                  />
                </div>

                <div>
                  <label
                    htmlFor="classi"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Class
                  </label>
                  <input
                    id="classi"
                    value={classi}
                    onChange={handleChange}
                    name="classi"
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="e.g. 10th Grade"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="DOB"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Date of Birth
                  </label>
                  <input
                    id="DOB"
                    value={DOB}
                    onChange={handleChange}
                    name="DOB"
                    type="date"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              </div>

              <button
                onClick={handleclick}
                className="w-full mt-8 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/25 active:scale-[0.98] cursor-pointer"
              >
                Create Student Profile
                <span className="text-xl">→</span>
              </button>
            </form>
          </div>

          {/* Generated Profiles */}
          <div className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Generated Profiles
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Student cards created from your submitted information.
                </p>
              </div>

              <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                {data.length} Profiles
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {data.map((item, index) => {
                return <Singleitem key={index} {...item} />;
              })}
            </div>

            {data.length === 0 && (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white px-5 py-12 text-center">
                <div className="text-4xl mb-3">👨‍🎓</div>
                <h3 className="text-lg font-semibold text-slate-800">
                  No Student Profiles Yet
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Submit the form above to generate your first student card.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MultipleControlled;
