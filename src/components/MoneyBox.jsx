import React from "react";
import * as motion from "motion/react-client";
import { useExpenseContext } from "../Context";

const MoneyBox = ({ title, amount=0, icon, color }) => {

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: [0, 0.71, 0.2, 1.01],
        }}
        className="flex justify-between items-center w-70 p-4 rounded-xl bg-transparent shadow-sm shadow-white"
      >
        <div className="">
          <p className={`text-lg`}>{title}</p>
          <h1 className={`text-2xl font-bold ${color}`}>
            ₹ {amount.toFixed(2)}
          </h1>
        </div>
        <div className={`${color} bg-white rounded-full p-3`}>{icon}</div>
      </motion.div>
    </>
  );
};

export default MoneyBox;
