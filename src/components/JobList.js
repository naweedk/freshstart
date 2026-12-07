
import React from "react";

import {
  Box,
  Grid,
  Typography,
  Pagination,
  Stack,
} from "@mui/material";

import JobCard from "./JobCard";

function JobList({
  jobs,
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (jobs.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" fontWeight={700}>
          No jobs found
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Try changing your search or selecting another city.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Grid container spacing={2.5}>
        {jobs.map((job, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={
              job.id ||
              `${job.company}-${job.title}-${job.city}-${index}`
            }
          >
            <JobCard job={job} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && (
        <Stack
          alignItems="center"
          spacing={1.5}
          sx={{ mt: 5, mb: 3 }}
        >
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            color="primary"
            shape="rounded"
            showFirstButton
            showLastButton
            siblingCount={1}
            boundaryCount={1}
          />

          <Typography variant="caption" color="text.secondary">
            Page {currentPage} of {totalPages}
          </Typography>
        </Stack>
      )}
    </Box>
  );
}

export default JobList;
