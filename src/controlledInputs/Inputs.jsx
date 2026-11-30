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
      <div className="w-1/2 shadow-gray-300 rounded-xl p-5 mx-auto mt-3 bg-gray-100">
        <form action="">
          <div className="flex flex-col gap-3">
            <label htmlFor="" className="text-md text-2xl">
              First Name:
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali..."
            />
            {error && (
              <p className="text-red-300 text-md font-semibold ">
                Please Enter in the input
              </p>
            )}
            {success && (
              <p className="text-green-300 font-semibold">
                Value Added Successfully
              </p>
            )}
            <label htmlFor="" className="text-md text-2xl">
              Last Name:
            </label>
            <input
              value={Lastname}
              onChange={(e) => setLastName(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ahmed..."
            />
            {error && (
              <p className="text-red-300 text-md font-semibold ">
                Please Enter in the input
              </p>
            )}
            {success && (
              <p className="text-green-300 font-semibold">
                Value Added Successfully
              </p>
            )}
            <label htmlFor="" className="text-md text-2xl">
              Phone:
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:038850..."
            />
            {error && (
              <p className="text-red-300 text-md font-semibold ">
                Please Enter in the input
              </p>
            )}
            {success && (
              <p className="text-green-300 font-semibold">
                Value Added Successfully
              </p>
            )}
          </div>

          <button
            onClick={handleclick}
            className="w-full text-center text-white bg-gray-900 rounded-lg p-3 mt-3 text-2xl cursor-pointer hover:bg-white-600 hover:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
    
        <div className="grid mx-auto text-center">
          {data.map((item, index) => {
            return (
              <SingleItem key={item.id} removeData={removeData} updateData={updateData} {...item} />
            );
          })}
        </div>
     
    </>
  );
};

export default Inputs;
