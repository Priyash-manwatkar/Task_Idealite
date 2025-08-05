import React, { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import ClaimsOptionCard from "./components/ClaimsOptionCard";
import defaults from "./data/defaultOptions.json";

export default function App() {
  const [tabIndex, setTabIndex] = useState(1); // Start with Expiring Terms selected, as in images
  const [expiring, setExpiring] = useState(defaults.expiringTerms);
  const [options, setOptions] = useState(defaults.coverageOptions);
  const [data,setData]=useState()

  const handleChange = (idx, updated) => {
    const copy = [...options];
    copy[idx] = updated;
    setOptions(copy);
  };

  const handleClone = (idx) => {
    const copy = [...options];
    const newOption = {
      ...options[idx],
      label: `Option ${options.length + 1}`,
    };
    copy.splice(idx + 1, 0, newOption);
    setOptions(copy);
  };

  const handleDelete = (idx) => {
    if (options.length === 1) return;
    const copy = [...options];
    copy.splice(idx, 1);
    setOptions(copy);
  };

  return (
    <Box p={3} sx={{ bgcolor: "#f7fafc", minHeight: "100vh" }}>
      <Tabs
        value={tabIndex}
        onChange={(_, newValue) => setTabIndex(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label="Coverage" />
        <Tab label="Expiring Terms" />
      </Tabs>

      {tabIndex === 0 ? (
        <Box display="flex" gap={2} sx={{ overflowX: "auto" }}>
          {options.map((option, idx) => (
            <ClaimsOptionCard
              key={idx}
              data={option}
              onChange={(updated) => handleChange(idx, updated)}
              onClone={() => handleClone(idx)}
              onDelete={() => handleDelete(idx)}
              canDelete={options.length > 1}
              showHeader
            />
          ))}
        </Box>
      ) : (
        <ClaimsOptionCard data={expiring} onChange={setExpiring} />
      )}
    </Box>
  );
}
