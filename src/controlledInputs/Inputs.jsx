import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import SingleItem from "./SingleItem";

const Inputs = () => {
  const [name, setName] = useState("");
  const [Lastname, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [data, setData] = useState([]);

  const removeData = (clickID) => {
    let newData = data.filter((item, index) => {
      return item.id != clickID;
    });
    setData(newData);
  };

  const updateData = (clickID,name,Lastname,phone) => {
    let updatedList = data.map((item, index) => {
      if(item.id === clickID){
        return{...item, name:name,Lastname:Lastname,phone:phone}
      }
      else{
        return item
      }
    });
    setData(updatedList)
  };

  const handleclick = (e) => {
    e.preventDefault();

    if (!name || !Lastname || !phone) {
      setError(true);
      setSuccess(false);
      toast.error("Please Enter a text");
    } else {
      setData([...data, { name, Lastname, phone, id: Date.now() }]);
      setError(false);
      setSuccess(true);
      setName("");
      setLastName("");
      setPhone("");

      toast.success("Added Value Successfully");
    }

    setTimeout(() => {
      setError(false);
      setSuccess(false);
    }, 3000);
  };

  return (
    <>
      <div className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              React CRUD Application
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Contact Management
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Manage your contacts effortlessly. Add, edit and organize your contact information in one place.
            </p>
          </div>

          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-bold text-slate-800">
                Add New Contact
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the details below to create a new contact.
              </p>
            </div>

            <form action="">
              <div className="flex flex-col gap-5">

                <div>
                  <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                    First Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    placeholder="e.g. Ali"
                  />
                  {error && (
                    <p className="mt-2 text-sm font-medium text-red-500">
                      Please Enter in the input
                    </p>
                  )}
                  {success && (
                    <p className="mt-2 text-sm font-medium text-green-600">
                      Value Added Successfully
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                    Last Name
                  </label>
                  <input
                    value={Lastname}
                    onChange={(e) => setLastName(e.target.value)}
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    placeholder="e.g. Ahmed"
                  />
                  {error && (
                    <p className="mt-2 text-sm font-medium text-red-500">
                      Please Enter in the input
                    </p>
                  )}
                  {success && (
                    <p className="mt-2 text-sm font-medium text-green-600">
                      Value Added Successfully
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="" className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    placeholder="e.g. 03001234567"
                  />
                  {error && (
                    <p className="mt-2 text-sm font-medium text-red-500">
                      Please Enter in the input
                    </p>
                  )}
                  {success && (
                    <p className="mt-2 text-sm font-medium text-green-600">
                      Value Added Successfully
                    </p>
                  )}
                </div>

              </div>

              <button
                onClick={handleclick}
                className="mt-7 w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl active:scale-[0.98]"
              >
                Add Contact
              </button>
            </form>
          </div>

          <div className="mt-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Your Contacts
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your saved contact information.
                </p>
              </div>
              <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
                {data.length} Contacts
              </span>
            </div>

            <div className="grid gap-5">
              {data.map((item, index) => {
                return (
                  <SingleItem key={item.id} removeData={removeData} updateData={updateData} {...item} />
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Inputs;