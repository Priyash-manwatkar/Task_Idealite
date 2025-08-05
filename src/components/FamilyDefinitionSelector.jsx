import React from "react";
import { ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";

const defs = [
  { label: "EMP", value: "EMP", desc: "EMP = Employee Only" },
  { label: "ESC", value: "ESC", desc: "ESC" },
  { label: "ESCP/I", value: "ESCP/I", desc: "ESCP/I" },
  { label: "Specify", value: "Specify", desc: "Specify" },
];

export default function FamilyDefinitionSelector({ value, onChange }) {
  const selectedDesc = defs.find((d) => d.value === value)?.desc || "";

  return (
    <>
      <ToggleButtonGroup
        color="success"
        value={value}
        exclusive
        onChange={(_, val) => val && onChange(val)}
        size="small"
        sx={{ height: 36, borderRadius: "0 20px 20px 0" }}
      >
        {defs.map((d) => (
          <ToggleButton key={d.value} value={d.value} sx={{ borderRadius: 0 }}>
            {d.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mt: 1 }}
      >
        {selectedDesc}
      </Typography>
    </>
  );
}
