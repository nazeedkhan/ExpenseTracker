import React from "react";
import { FaPlus } from "react-icons/fa";
import { useExpenseContext } from "../Context";

const AddIncome = () => {
  const { addIncome, setAddIncome, setLocalStorageData } = useExpenseContext();

  function handleAddIncome(e) {
    e.preventDefault();
    let name = e.target.name;
    let value = e.target.value;
    setAddIncome({ ...addIncome, [name]: value });
  }

  function handleAddIncomeSubmit() {
    // console.log("adding to local storage");
    let newAddIncome = {
      id: Date.now(),
      ...addIncome,
    };

    let currentData = JSON.parse(localStorage.getItem("expenseTracker")) || [];
    currentData.push(newAddIncome);
    localStorage.setItem("expenseTracker", JSON.stringify(currentData));
    alert("Income Added Successfully!");
    setLocalStorageData(currentData)
    setAddIncome({
      type: "income",
      description: "",
      amount: "",
      category: "",
      date: "",
    });
  }

  return (
    <div className="bg-transparent rounded-2xl shadow-sm shadow-white mb-16">
      <div className="hero-content">
        <div className="card bg-transparent w-full">
          <div className="card-body">
            <div className="flex gap-3 justify-center  items-center">
              <FaPlus
                size="32px"
                className="rounded-full bg-white text-green-500 p-1"
              />
              <p className="text-2xl font-semibold">New Income</p>
            </div>
            <fieldset className="fieldset my-6">
              <label className="label text-lg text-gray-200">Description</label>
              <input
                name="description"
                value={addIncome.description}
                type="text"
                className="input outline-none border-none w-full mb-3 text-green-400"
                placeholder="Enter the description..."
                onChange={handleAddIncome}
              />
              <label className="label text-lg text-gray-200">Amount</label>
              <input
                name="amount"
                value={addIncome.amount}
                type="number"
                className="input outline-none border-none w-full mb-3 text-green-400"
                placeholder="₹ 0.00"
                onChange={handleAddIncome}
              />
              <label className="label text-lg text-gray-200">Category</label>
              <input
                name="category"
                value={addIncome.category}
                type="text"
                className="input outline-none border-none w-full mb-3 text-green-400"
                placeholder="Income category is..."
                onChange={handleAddIncome}
              />
              <label className="label text-lg text-gray-200">Date</label>
              <input
                name="date"
                value={addIncome.date}
                type="date"
                className="input outline-none border-none w-full mb-3 text-green-400"
                onChange={handleAddIncome}
              />
              <button
                className="btn bg-green-700 mt-6"
                onClick={handleAddIncomeSubmit}
              >
                ADD INCOME
              </button>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddIncome;
