import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
import { FaPencil } from "react-icons/fa6";
import toast from "react-hot-toast";

const SingleItem = ({ name, Lastname, phone, id, removeData,updateData }) => {
  const [updated, setUpdated] = useState(name);
  const [secupdated, setsecUpdated] = useState(Lastname);
  const [thirdupdated, setthirdUpdated] = useState(phone);
  const [show, setShow] = useState(false);

  const clickHandle = (e) => {
    e.preventDefault();
    if (!updated || !secupdated || !thirdupdated) {
      toast.error("Please Enter a text");
    } else {
      setShow(false)
      updateData(id, updated, secupdated, thirdupdated);
      toast.success("Added Value Successfully");
    }
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">First Name</th>
                <th className="px-6 py-4">Last Name</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4 text-center">Delete</th>
                <th className="px-6 py-4 text-center">Edit</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t border-slate-100 text-sm font-medium text-slate-700">
                <td className="px-6 py-5">{name}</td>
                <td className="px-6 py-5">{Lastname}</td>
                <td className="px-6 py-5">{phone}</td>
                <td className="px-6 py-5 text-center">
                  <MdDelete
                    onClick={() => removeData(id)}
                    className="mx-auto cursor-pointer text-2xl text-red-500 transition hover:scale-125 hover:text-red-700"
                  />
                </td>
                <td className="px-6 py-5 text-center">
                  {updated && (
                    <FaPencil
                      onClick={() => setShow(!show)}
                      className="mx-auto cursor-pointer text-xl text-indigo-500 transition hover:scale-125 hover:text-indigo-700"
                    />
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 p-5 sm:hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Contact
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-800">
                {name} {Lastname}
              </h3>
            </div>
            <div className="flex items-center gap-4">
              <MdDelete
                onClick={() => removeData(id)}
                className="cursor-pointer text-2xl text-red-500"
              />
              {updated && (
                <FaPencil
                  onClick={() => setShow(!show)}
                  className="cursor-pointer text-xl text-indigo-500"
                />
              )}
            </div>
          </div>
          <div className="border-t border-slate-100 pt-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Phone Number
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {phone}
            </p>
          </div>
        </div>

      </div>

      {show && (
        <div className="mx-auto mt-4 w-full max-w-2xl rounded-2xl border border-indigo-100 bg-white p-5 shadow-lg sm:p-7">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-800">
              Edit Contact
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Update the contact information below.
            </p>
          </div>

          <form action="">
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                  First Name
                </label>
                <input
                  value={updated}
                  onChange={(e) => setUpdated(e.target.value)}
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  placeholder="e.g. Ali"
                />
              </div>

              <div>
                <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                  Last Name
                </label>
                <input
                  value={secupdated}
                  onChange={(e) => setsecUpdated(e.target.value)}
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  placeholder="e.g. Ahmed"
                />
              </div>

              <div>
                <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  value={thirdupdated}
                  onChange={(e) => setthirdUpdated(e.target.value)}
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  placeholder="e.g. 03001234567"
                />
              </div>
            </div>
            

            <button
              onClick={clickHandle}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-indigo-700 active:scale-[0.98]"
            >
              Update Contact
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default SingleItem;