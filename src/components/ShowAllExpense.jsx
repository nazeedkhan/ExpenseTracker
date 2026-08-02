import * as React from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import SingleEntry from "./SingleEntry";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";
import { useExpenseContext } from "../Context";
import { useState } from "react";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <div>{children}</div>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function ShowAllExpense() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const { localStorageData } = useExpenseContext();
  localStorageData.reverse();
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        bgcolor: "transparent",
        width: 500,
        "@media (max-width:505px)": {
            width: 450,
          },
          "@media (max-width:461px)": {
            width: 400,
          },
          "@media (max-width:408px)": {
            width: 350,
          },
      }}
    >
      <AppBar
        position="static"
        style={{
          backgroundColor: "transparent",
          boxShadow: "1px 1px 3px white",
          borderRadius: "10px",
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="secondary"
          textColor="inherit"
          variant="fullWidth"
          aria-label="full width tabs example"
        >
          <Tab
            label="All Entries"
            {...a11yProps(0)}
            style={{ color: "#ffffff", fontWeight: "bolder", fontSize: "18px" }}
          />
          <Tab
            label="Expense"
            {...a11yProps(1)}
            style={{ color: "red", fontWeight: "bolder", fontSize: "18px" }}
          />
          <Tab
            label="Income"
            {...a11yProps(2)}
            style={{ color: "#00c246", fontWeight: "bolder", fontSize: "18px" }}
          />
        </Tabs>
      </AppBar>

      {/* All Entries */}
      <TabPanel
        value={value}
        index={0}
        dir={theme.direction}
        style={{ padding: "0px", width: "100%" }}
      >
        <div className=" w-[109%] rounded-2xl p-2 -mt-5 -ml-5 flex flex-col gap-3 max-[505px]:w-[116%] max-[505px]:-ml-8 max-[461px]:w-[124%] max-[461px]:-ml-10 ">
          {localStorageData.map((item, index) => (
            <div key={index}>
              {item.type === "income" ? (
                <SingleEntry
                  color="text-green-600"
                  icon={<FaArrowTrendUp className="size-6" />}
                  symbol="+"
                  amount={item.amount}
                  title={item.description}
                  category={item.category}
                  date={item.date}
                  id={item.id}
                />
              ) : (
                <SingleEntry
                  color="text-red-600"
                  icon={<FaArrowTrendDown className="size-6" />}
                  symbol="-"
                  amount={item.amount}
                  title={item.description}
                  category={item.category}
                  date={item.date}
                  id={item.id}
                />
              )}
            </div>
          ))}
        </div>
      </TabPanel>

      {/* Expense  */}
      <TabPanel
        value={value}
        index={1}
        dir={theme.direction}
        style={{ padding: "0px", width: "100%", height: "auto" }}
      >
        <div className=" w-[109%] rounded-2xl p-2 -mt-5 -ml-5 flex flex-col gap-3">
          {localStorageData
            .map((item, index) => (
              <div key={index}>
                {item.type === "expense" && (
                  <SingleEntry
                    color="text-red-600"
                    icon={<FaArrowTrendDown className="size-6" />}
                    symbol="-"
                    amount={item.amount}
                    title={item.description}
                    category={item.category}
                    date={item.date}
                    id={item.id}
                  />
                )}
              </div>
            ))}
        </div>
      </TabPanel>

      {/* Income */}
      <TabPanel
        value={value}
        index={2}
        dir={theme.direction}
        style={{ padding: "0px", width: "100%" }}
      >
        <div className=" w-[109%] rounded-2xl p-2 -mt-5 -ml-5 flex flex-col gap-3">
          {localStorageData.map((item, index) => (
            <div key={index}>
              {item.type === "income" && (
                <SingleEntry
                  color="text-green-600"
                  icon={<FaArrowTrendUp className="size-6" />}
                  symbol="+"
                  amount={item.amount}
                  title={item.description}
                  category={item.category}
                  date={item.date}
                  id={item.id}
                />
              )}
            </div>
          ))}
        </div>
      </TabPanel>
    </Box>
  );
}

export default ShowAllExpense;
