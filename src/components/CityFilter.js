
import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

function CityFilter({ selectedCity, cities, onCityChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel id="city-filter-label">Select City</InputLabel>

      <Select
        labelId="city-filter-label"
        id="city-filter"
        value={selectedCity}
        label="Select City"
        onChange={(event) => onCityChange(event.target.value)}
        startAdornment={
          <LocationOnOutlinedIcon
            sx={{ color: "#64748b", mr: 1 }}
          />
        }
        sx={{
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          minHeight: 54,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#e2e8f0",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#93c5fd",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#2563eb",
          },
        }}
      >
        <MenuItem value="all">All Cities</MenuItem>

        {cities.map((city) => (
          <MenuItem key={city} value={city}>
            {city}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default CityFilter;
