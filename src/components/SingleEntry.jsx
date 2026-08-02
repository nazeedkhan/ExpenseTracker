import React from "react";
import { MdDeleteForever, MdDateRange } from "react-icons/md";
import { FaEdit, FaTag } from "react-icons/fa";
import { useExpenseContext } from "../Context";

const SingleEntry = ({
  color,
  icon,
  symbol,
  title,
  date,
  category,
  amount,
  id,
}) => {
  const { setLocalStorageData } = useExpenseContext();
  function handleDelete() {
    let oldData = JSON.parse(localStorage.getItem("expenseTracker")) || [];
    let newData = oldData.filter((item) => item.id !== id);
    localStorage.setItem("expenseTracker", JSON.stringify(newData));
    setLocalStorageData(newData);
  }

  return (
    <>
      <div className="flex items-center justify-between bg-transparent rounded-2xl shadow-sm shadow-white  gap-3 px-1 py-1 max-[461px]:p-0  max-[437px]:w-[87%] max-[437px]:ml-6">
        <div className="flex gap-1">
          <div
            className={`${color} bg-white rounded-full p-3 m-1 max-[437px]:`}
          >
            {icon}
          </div>
          <div className="flex gap-1 flex-col">
            <h1 className="text-[18px] max-[437px]:text-[16px]">{title}</h1>
            <div className="flex gap-2 justify-between">
              <div className="flex gap-1 justify-center items-center max-[437px]:text-[13px]">
                <FaTag className="size-3" />
                <p>{category}</p>
              </div>
              <div className="flex gap-1 justify-center items-center max-[437px]:text-[13px]">
                <MdDateRange className="size-4" />
                <p>{date}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pr-1 max-[437px]:gap-2">
          <h1
            className={`text-lg font-semibold ${color} max-[437px]:text-[15px]`}
          >
            <span>{symbol} </span>₹{amount}
          </h1>
          <MdDeleteForever
            onClick={handleDelete}
            className="size-6 hover:text-red-700 max-[437px]:size-4"
          />
        </div>
      </div>
    </>
  );
};

export default SingleEntry;
