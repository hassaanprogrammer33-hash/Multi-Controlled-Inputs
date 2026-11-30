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
      <div className="text-semibold text-2xl shadow-lg rounded-2xl bg-white p-2 w-full flex flex-col justify-around text-center items-center">
        <div className="flex items-center gap-3">
          <table>
            <thead>
              <tr>
                <th className="p-4 border-r border-gray-500">First Name</th>
                <th className="p-4 border-r border-gray-500">Last Name</th>
                <th className="p-4 border-r border-gray-500">Phone Number</th>
                <th className="p-4 border-r border-gray-500">Delete</th>
                <th className="p-4 border-r border-gray-500">Edit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border-r border-gray-500">{name}</td>
                <td className="p-4 border-r border-gray-500">{Lastname}</td>
                <td className="p-4 border-r border-gray-500">{phone}</td>
                <td>
                  <h2 className="p-4 border-r border-gray-500">
                    <MdDelete
                      onClick={() => removeData(id)}
                      className="text-red-500 text-3xl hover:scale-110 cursor-pointer"
                    />
                  </h2>
                </td>
                <td>
                  {updated && (
                    <h2 className="p-4 border-r border-gray-500">
                      <FaPencil
                        onClick={() => setShow(!show)}
                        className="text-blue-500 text-3xl hover:scale-110 cursor-pointer"
                      />
                    </h2>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="w-1/2 shadow-gray-300 rounded-xl p-5 mx-auto mt-3 bg-gray-100">
        {show && (
          <form action="">
            <label htmlFor="" className="text-md text-2xl">
              First Name:
            </label>
            <input
              value={updated}
              onChange={(e) => setUpdated(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali..."
            />
            <label htmlFor="" className="text-md text-2xl">
              Last Name:
            </label>
            <input
              value={secupdated}
              onChange={(e) => setsecUpdated(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali..."
            />
            <label htmlFor="" className="text-md text-2xl">
              Phone:
            </label>
            <input
              value={thirdupdated}
              onChange={(e) => setthirdUpdated(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali..."
            />
            <button
              onClick={clickHandle}
              className="w-full text-center text-white bg-gray-900 rounded-lg p-3 mt-3 text-2xl cursor-pointer hover:bg-white-600 hover:scale-95"
            >
              Update
            </button>
          </form>
        )}
      </div>
    </>
  );
};

export default SingleItem;
