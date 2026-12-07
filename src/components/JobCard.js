
import React from "react";

import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  Button,
  Divider,
  Stack,
} from "@mui/material";

import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";

function formatPostedDate(date) {
  if (!date) return "Recently posted";

  // Parse date-only strings at midday to avoid timezone date shifts.
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T12:00:00`)
    : new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function JobCard({ job }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "#fff",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
        "&:hover": {
          borderColor: "#93c5fd",
          transform: "translateY(-4px)",
          boxShadow: "0 12px 28px rgba(15, 23, 42, 0.08)",
        },
      }}
    >
      <CardContent
        sx={{
          p: 2.5,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          "&:last-child": { pb: 2.5 },
        }}
      >
        {/* Title and experience badge */}
        <Stack
          direction="row"
          alignItems="flex-start"
          justifyContent="space-between"
          spacing={1}
          mb={2}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "#172554",
              fontWeight: 750,
              lineHeight: 1.4,
              minHeight: "2.8em",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              overflowWrap: "anywhere",
            }}
          >
            {job.title}
          </Typography>

          <Chip
            label="Fresher"
            size="small"
            sx={{
              flexShrink: 0,
              height: 24,
              backgroundColor: "#dcfce7",
              color: "#15803d",
              fontWeight: 700,
              fontSize: "0.72rem",
            }}
          />
        </Stack>

        {/* Company */}
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <BusinessOutlinedIcon
            sx={{ color: "#64748b", fontSize: 19 }}
          />
          <Typography
            variant="body2"
            fontWeight={600}
            color="text.primary"
            noWrap
          >
            {job.company || "Company not specified"}
          </Typography>
        </Stack>

        {/* Job details */}
        <Stack spacing={1.5} mb={2.5}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <LocationOnOutlinedIcon
              sx={{ color: "#64748b", fontSize: 19 }}
            />
            <Typography variant="body2" color="text.secondary">
              {job.city || "Location not specified"}
            </Typography>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1}>
            <WorkOutlineOutlinedIcon
              sx={{ color: "#64748b", fontSize: 19 }}
            />
            <Typography variant="body2" color="text.secondary">
              {job.experience || "Fresher"}
            </Typography>
          </Stack>
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        <Divider sx={{ mb: 2 }} />

        {/* Posted date */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.8}
          mb={2}
        >
          <CalendarTodayOutlinedIcon
            sx={{ fontSize: 16, color: "#94a3b8" }}
          />
          <Typography variant="caption" color="text.secondary">
            Posted {formatPostedDate(job.posted_on)}
          </Typography>
        </Stack>

        {/* Apply button */}
        <Button
          fullWidth
          variant="contained"
          endIcon={<OpenInNewRoundedIcon />}
          href={job.url || undefined}
          target={job.url ? "_blank" : undefined}
          rel={job.url ? "noopener noreferrer" : undefined}
          disabled={!job.url}
          sx={{
            py: 1,
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2,
            backgroundColor: "#2563eb",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "none",
            },
          }}
        >
          Apply Now
        </Button>
      </CardContent>
    </Card>
  );
}

export default JobCard;
