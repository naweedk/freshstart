
import React, { useEffect, useMemo, useState } from "react";

import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
  Chip,
} from "@mui/material";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CityFilter from "./components/CityFilter";
import JobList from "./components/JobList";

import jobsData from "./data/jobs.json";
import "./App.css";

const JOBS_PER_PAGE = 20;

const CITY_ALIASES = {
  bangalore: "Bengaluru",
  gurgaon: "Gurugram",
  delhi: "New Delhi",
  "navi mumbai": "Mumbai",
};

const normalizeCity = (city = "") => {
  const normalized = city.trim().replace(/\s+/g, " ");

  return (
    CITY_ALIASES[normalized.toLowerCase()] ||
    normalized.replace(/\b\w/g, (char) => char.toUpperCase())
  );
};

const minYears = (experience = "") => {
  const value = experience.toLowerCase();

  if (
    value.includes("fresher") ||
    value.includes("intern")
  ) {
    return 0;
  }

  const numbers = value.match(/\d+/g);

  return numbers ? Math.min(...numbers.map(Number)) : null;
};

const isFresher = (job) => {
  const years = minYears(job.experience);
  return years !== null && years <= 1;
};

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const fresherJobs = useMemo(() => {
    const seen = new Set();

    return jobsData
      .filter(isFresher)
      .map((job) => ({
        ...job,
        city: normalizeCity(job.city),
      }))
      .filter((job) => {
        const key = [
          job.company?.trim().toLowerCase(),
          job.title?.trim().toLowerCase(),
          job.city.toLowerCase(),
        ].join("|");

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
      });
  }, []);

  const cities = useMemo(() => {
    return [...new Set(fresherJobs.map((job) => job.city))]
      .filter(Boolean)
      .sort();
  }, [fresherJobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return fresherJobs.filter((job) => {
      const matchesSearch =
        job.title?.toLowerCase().includes(query) ||
        job.company?.toLowerCase().includes(query);

      const matchesCity =
        selectedCity === "all" || job.city === selectedCity;

      return matchesSearch && matchesCity;
    });
  }, [fresherJobs, searchQuery, selectedCity]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCity]);

  const totalPages = Math.ceil(
    filteredJobs.length / JOBS_PER_PAGE
  );

  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * JOBS_PER_PAGE;

    return filteredJobs.slice(
      startIndex,
      startIndex + JOBS_PER_PAGE
    );
  }, [filteredJobs, currentPage]);

  const startJob = filteredJobs.length
    ? (currentPage - 1) * JOBS_PER_PAGE + 1
    : 0;

  const endJob = Math.min(
    currentPage * JOBS_PER_PAGE,
    filteredJobs.length
  );

  return (
    <Box className="app">
      <Navbar />

      <Container maxWidth="lg">
        <Box className="hero-section">
          <Chip
            label="YOUR NEXT OPPORTUNITY STARTS HERE"
            color="primary"
            variant="outlined"
            sx={{
              mb: 2,
              fontWeight: 700,
              letterSpacing: 1,
              borderRadius: 1,
            }}
          />

          <Typography
            variant="h2"
            component="h1"
            className="hero-title"
          >
            Find your first <span>opportunity.</span>
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 2, maxWidth: 580, lineHeight: 1.8 }}
          >
            Discover fresher-friendly jobs and internships.
            Find opportunities that match your skills and location.
          </Typography>
        </Box>

        <Box className="filter-section">
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <CityFilter
                selectedCity={selectedCity}
                cities={cities}
                onCityChange={setSelectedCity}
              />
            </Grid>
          </Grid>
        </Box>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          gap={2}
          sx={{ mt: 6, mb: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Latest opportunities
            </Typography>

            <Typography variant="body2" color="text.secondary" mt={0.5}>
              {filteredJobs.length > 0
                ? `Showing ${startJob}–${endJob} of ${filteredJobs.length} jobs`
                : "Explore jobs suitable for freshers."}
            </Typography>
          </Box>

          <Chip
            label={`${filteredJobs.length} jobs found`}
            color="primary"
            variant="outlined"
          />
        </Stack>

        <JobList
          jobs={paginatedJobs}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

        <Box className="footer">
          <Typography variant="body2" color="text.secondary">
            FreshStart — Helping you find your first opportunity.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
