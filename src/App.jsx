import React from "react";
import Header from "./components/Header";
import MoneyBox from "./components/MoneyBox";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaArrowTrendDown } from "react-icons/fa6";
import { FaIndianRupeeSign } from "react-icons/fa6";
import AddEntry from "./components/AddEntry";
import { useExpenseContext } from "./Context";
import ShowAllExpense from "./components/ShowAllExpense";
import Footer from "./components/Footer";

const App = () => {
  const { incomeExpense } = useExpenseContext();

  return (
    <>
      <div className="min-h-screen bg-linear-to-r from-[black] to-[#450693] flex flex-col items-center">
        <Header />
        <div className="flex gap-4 max-[880px]:flex-col mb-8 max-[880px]:mb-16">
          <MoneyBox
            title="Total Income"
            amount={incomeExpense.sum_income}
            color="text-green-600"
            icon={<FaArrowTrendUp className="size-6" />}
          />
          <MoneyBox
            title="Total Expenses"
            amount={incomeExpense.sum_expense}
            color="text-red-600"
            icon={<FaArrowTrendDown className="size-6" />}
          />
          <MoneyBox
            title="Net Balance"
            amount={incomeExpense.sum_income - incomeExpense.sum_expense}
            color="text-blue-500"
            icon={<FaIndianRupeeSign className="size-6" />}
          />
        </div>
        <div className="flex gap-8 max-[880px]:flex-col justify-center">
          <AddEntry />
          <ShowAllExpense />
        </div>
        <div className="max-[880px]:mt-16 mb-3 mt-8">
          <Footer />
        </div>
      </div>
    </>
  );
};

export default App;
