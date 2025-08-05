import React from "react";
import {
  Box,
  Typography,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  ToggleButtonGroup,
  ToggleButton,
  IconButton,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import FamilyDefinitionSelector from "./FamilyDefinitionSelector";

const siOptions = [100000, 200000, 300000, 400000, 500000, 750000];

const SectionHeader = ({ label }) => (
  <Box
    bgcolor="primary.main"
    color="white"
    px={2}
    py={1}
    borderRadius="999px 0 0 999px"
    minWidth={140}
    textAlign="center"
  >
    <Typography variant="body2" fontWeight="bold">
      {label}
    </Typography>
  </Box>
);

export default function ClaimsOptionCard({
  data,
  onChange,
  onClone,
  onDelete,
  canDelete,
  showHeader = false,
}) {
  const handleChange = (updates) => onChange({ ...data, ...updates });

  const totalLives = Number(data.employees || 0) + Number(data.dependents || 0);

  const siDisplay = data.sumInsured || data.sumInsuredCustom || 0;
  const siLabel = `Rs. ${siDisplay.toLocaleString("en-IN")}`;

  return (
    <Box
      sx={{ minWidth: 400, p: 2, border: "1px solid #ddd", borderRadius: 2 }}
    >
      {showHeader && (
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6">{data.label}</Typography>
          <Box>
            {onClone && (
              <IconButton onClick={onClone}>
                <ContentCopyIcon />
              </IconButton>
            )}
            {onDelete && (
              <IconButton onClick={onDelete} disabled={!canDelete}>
                <DeleteIcon />
              </IconButton>
            )}
          </Box>
        </Box>
      )}

      {/* Family Definition */}
      <Box display="flex" alignItems="center" mb={2}>
        <SectionHeader label="Family Definition" />
        <FamilyDefinitionSelector
          value={data.familyDefinition}
          onChange={(val) => handleChange({ familyDefinition: val })}
        />
      </Box>

      {/* Breakup of Lives */}
      <Box mb={2}>
        <Box display="flex" alignItems="center" mb={1}>
          <SectionHeader label="Breakup of Lives" />
        </Box>
        <Box ml={4}>
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography>No. of Employees</Typography>
            <TextField
              size="small"
              type="number"
              value={data.employees}
              onChange={(e) => handleChange({ employees: e.target.value })}
              sx={{ width: 100 }}
            />
          </Box>
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography>No. of Dependents</Typography>
            <TextField
              size="small"
              type="number"
              value={data.dependents}
              onChange={(e) => handleChange({ dependents: e.target.value })}
              sx={{ width: 100 }}
            />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography>Total Lives</Typography>
            <TextField
              size="small"
              type="number"
              value={totalLives}
              InputProps={{ readOnly: true }}
              sx={{ width: 100 }}
            />
          </Box>
        </Box>
      </Box>

      {/* Sum Insured */}
      <Box mb={2}>
        <Box display="flex" alignItems="center" mb={1}>
          <SectionHeader label="Sum Insured" />
          <ToggleButtonGroup
            color="success"
            exclusive
            value={data.sumInsuredType}
            onChange={(_, val) =>
              handleChange({
                sumInsuredType: val,
                sumInsured: val === "Uniform" ? data.sumInsured : "",
              })
            }
            size="small"
            sx={{ height: 36, borderRadius: "0 20px 20px 0" }}
          >
            <ToggleButton value="Uniform">Uniform</ToggleButton>
            <ToggleButton value="Various SI">Various SI</ToggleButton>
            <ToggleButton value="Specify">Specify</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        {data.sumInsuredType === "Uniform" && (
          <RadioGroup
            value={data.sumInsured.toString()}
            onChange={(e) =>
              handleChange({
                sumInsured: Number(e.target.value),
                sumInsuredCustom: "",
              })
            }
            sx={{ ml: 4 }}
          >
            <Box display="flex" gap={2}>
              {siOptions.slice(0, 3).map((val) => (
                <FormControlLabel
                  key={val}
                  value={val.toString()}
                  control={<Radio size="small" />}
                  label={`${val.toLocaleString("en-IN")}`}
                />
              ))}
            </Box>
            <Box display="flex" gap={2}>
              {siOptions.slice(3).map((val) => (
                <FormControlLabel
                  key={val}
                  value={val.toString()}
                  control={<Radio size="small" />}
                  label={`${val.toLocaleString("en-IN")}`}
                />
              ))}
            </Box>
          </RadioGroup>
        )}
        <Box ml={4} mt={1}>
          <TextField
            size="small"
            label="Enter Sum Insured"
            value={data.sumInsuredCustom}
            onChange={(e) =>
              handleChange({ sumInsuredCustom: e.target.value, sumInsured: "" })
            }
            disabled={!!data.sumInsured}
            fullWidth
            sx={{ mb: 1 }}
          />
          <TextField
            size="small"
            label="Add Comment"
            value={data.sumInsuredComment}
            onChange={(e) =>
              handleChange({ sumInsuredComment: e.target.value })
            }
            fullWidth
            sx={{ mb: 1 }}
          />
          <Typography variant="caption" color="text.secondary">
            {siLabel}
          </Typography>
        </Box>
      </Box>

      {/* Sum Insured Type */}
      <Box display="flex" alignItems="center" mb={2}>
        <SectionHeader label="Sum Insured Type" />
        <ToggleButtonGroup
          color="success"
          exclusive
          value={data.sumInsuredFamilyType}
          onChange={(_, val) => handleChange({ sumInsuredFamilyType: val })}
          size="small"
          sx={{ height: 36, borderRadius: "0 20px 20px 0" }}
        >
          <ToggleButton value="Family Floater">Family Floater</ToggleButton>
          <ToggleButton value="Individual">Individual</ToggleButton>
          <ToggleButton value="Specify">Specify</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ ml: 4, display: "block", mb: 2 }}
      >
        {data.sumInsuredFamilyType}
      </Typography>

      {/* Domiciliary Treatment */}
      <Box mb={2}>
        <Box display="flex" alignItems="center" mb={1}>
          <SectionHeader label="Domiciliary treatment" />
          <ToggleButtonGroup
            color="success"
            exclusive
            value={data.domiciliaryTreatment}
            onChange={(_, val) => handleChange({ domiciliaryTreatment: val })}
            size="small"
            sx={{ height: 36, borderRadius: "0 20px 20px 0" }}
          >
            <ToggleButton value="Covered">Covered</ToggleButton>
            <ToggleButton value="Not Covered">Not Covered</ToggleButton>
            <ToggleButton value="Specify">Specify</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        {data.domiciliaryTreatment === "Covered" && (
          <RadioGroup
            value={data.domiciliaryLimit}
            onChange={(e) => handleChange({ domiciliaryLimit: e.target.value })}
            sx={{ ml: 4 }}
          >
            <FormControlLabel
              value="sum"
              control={<Radio size="small" />}
              label="Covered up to sum insured"
            />
            <FormControlLabel
              value="35"
              control={<Radio size="small" />}
              label="Covered up to 35% of sum insured"
            />
          </RadioGroup>
        )}
        <Box ml={4} mt={1}>
          <TextField
            size="small"
            label="Add Comment"
            value={data.domiciliaryComment}
            onChange={(e) =>
              handleChange({ domiciliaryComment: e.target.value })
            }
            fullWidth
            sx={{ mb: 1 }}
          />
          <Typography variant="caption" color="text.secondary">
            {data.domiciliaryTreatment === "Covered"
              ? data.domiciliaryLimit === "35"
                ? "(Covered up to 35% of sum insured)"
                : "(Covered up to sum insured)"
              : ""}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
