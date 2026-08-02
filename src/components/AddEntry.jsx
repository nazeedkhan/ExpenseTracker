import * as React from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import AddExpense from "./AddExpense";
import AddIncome from "./AddIncome";
import { small } from "motion/react-client";
import * as motion from "motion/react-client";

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
        <Box sx={{ p: 1 }}>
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

function AddEntry() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <Box
        sx={{
          bgcolor: "transparent",
          width: 500,
          "@media (max-width:505px)": {
            width: 400,
          },
          "@media (max-width:394px)": {
            width: 350,
          },
          "@media (max-width:354px)": {
            width: 300,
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
            textColor="inherit"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab
              label="Add Income"
              {...a11yProps(0)}
              style={{
                color: "#00c246",
                fontWeight: "bolder",
                fontSize: "18px",
              }}
            />
            <Tab
              label="Add Expense"
              {...a11yProps(1)}
              style={{ color: "red", fontWeight: "bolder", fontSize: "18px" }}
            />
          </Tabs>
        </AppBar>
        <TabPanel value={value} index={0}>
          <AddIncome />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <AddExpense />
        </TabPanel>
      </Box>
    </div>
  );
}

export default AddEntry;
