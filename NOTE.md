What broke: Create React App may reject importing jobs.json from outside src (ModuleScopePlugin restriction).
What changed: Move/copy the dataset to frontend/src/data/jobs.json.
What changed: Update the import to ./data/jobs.json.
What changed: Keep the original root-level dataset unchanged as the source copy.
What was thrown away: The outside-`src` import path(../../data/jobs.json).
Not verified: The uploaded dataset appeared truncated; confirm it is a valid JSON array before running the app.
Not verified: No evidence yet that the app ha