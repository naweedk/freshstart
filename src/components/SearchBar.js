
import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <TextField
      fullWidth
      size="medium"
      placeholder="Search jobs by title..."
      value={searchQuery}
      onChange={(event) => onSearchChange(event.target.value)}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon sx={{ color: "#64748b" }} />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          minHeight: 54,
          "& fieldset": {
            borderColor: "#e2e8f0",
          },
          "&:hover fieldset": {
            borderColor: "#93c5fd",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#2563eb",
          },
        },
      }}
      inputProps={{
        "aria-label": "Search jobs by title",
      }}
    />
  );
}

export default SearchBar;
