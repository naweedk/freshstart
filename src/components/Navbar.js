
import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Container,
} from "@mui/material";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";

function Navbar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #eeeeee",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72 }}>
          {/* Brand */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              flexGrow: 1,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                backgroundColor: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
              }}
            >
              <WorkOutlineRoundedIcon />
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "#172554",
                letterSpacing: "-0.5px",
              }}
            >
              FreshStart
            </Typography>
          </Box>

          {/* Navigation */}
          <Button
            variant="text"
            sx={{
              color: "#475569",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": {
                color: "#2563eb",
                backgroundColor: "#eff6ff",
              },
            }}
          >
            Explore Jobs
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
