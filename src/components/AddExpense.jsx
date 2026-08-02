import React from "react";
import { FaPlus } from "react-icons/fa";
import { useExpenseContext } from "../Context";

const AddExpense = () => {
  const { addExpense, setAddExpense, setLocalStorageData } = useExpenseContext();

  function handleAddExpense(e) {
    e.preventDefault();
    let name = e.target.name;
    let value = e.target.value;
    setAddExpense({ ...addExpense, [name]: value });
  }

  function handleAddExpenseSubmit() {
    // console.log("adding to local storage");
    let newAddIncome = {
      id: Date.now(),
      ...addExpense,
    };

    let currentData = JSON.parse(localStorage.getItem("expenseTracker")) || [];
    currentData.push(newAddIncome);
    localStorage.setItem("expenseTracker", JSON.stringify(currentData));
    alert("Expense Added Successfully!");
    setLocalStorageData(currentData)
    setAddExpense({
      type: "expense",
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
                className="rounded-full bg-white text-red-500 p-1"
              />
              <p className="text-2xl font-semibold">New Expense</p>
            </div>
            <fieldset className="fieldset my-6">
              <label className="label text-lg text-gray-200">Description</label>
              <input
                name="description"
                value={addExpense.description}
                type="text"
                className="input outline-none border-none w-full mb-3 text-red-400"
                placeholder="Enter the description..."
                onChange={handleAddExpense}
              />
              <label className="label text-lg text-gray-200 ">Amount</label>
              <input
                name="amount"
                value={addExpense.amount}
                type="number"
                className="input outline-none border-none w-full mb-3 text-red-400"
                placeholder="₹ 0.00"
                onChange={handleAddExpense}
              />
              <label className="label text-lg text-gray-200">Category</label>
              <input
                name="category"
                value={addExpense.category}
                type="text"
                className="input outline-none border-none w-full mb-3 text-red-400"
                placeholder="Expense category is..."
                onChange={handleAddExpense}
              />
              <label className="label text-lg text-gray-200">Date</label>
              <input
                name="date"
                value={addExpense.date}
                type="date"
                className="input outline-none border-none w-full mb-3 text-red-400"
                onChange={handleAddExpense}
              />
              <button
                className="btn bg-red-700 mt-6"
                onClick={handleAddExpenseSubmit}
              >
                ADD EXPENSE
              </button>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;
