import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [incomeExpense, setIncomeExpense] = useState({
    sum_expense: 0,
    sum_income: 0,
  });

  const [localStorageData, setLocalStorageData] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("expenseTracker")) || [];
    setLocalStorageData(data);

    for (let i = 0; i < data.length; i++) {
      let a = parseInt(data[i].amount);
      if (data[i].type === "income") {
        setIncomeExpense((prev) => ({
          ...prev,
          sum_income: prev.sum_income + a,
        }));
      } else {
        setIncomeExpense((prev) => ({
          ...prev,
          sum_expense: prev.sum_expense + a,
        }));
      }
    }
  }, []);

  console.log(incomeExpense);
  const [addIncome, setAddIncome] = useState({
    type: "income",
    description: "",
    amount: "",
    category: "",
    date: "",
  });

  const [addExpense, setAddExpense] = useState({
    type: "expense",
    description: "",
    amount: "",
    category: "",
    date: "",
  });

  const value = {
    addIncome,
    setAddIncome,
    addExpense,
    setAddExpense,
    localStorageData,
    setLocalStorageData,
    incomeExpense,
    setIncomeExpense,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};

export const useExpenseContext = () => {
  return useContext(ExpenseContext);
};
