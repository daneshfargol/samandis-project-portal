# Position-based learning recommendations

The reference catalogue is in `hr-learning-paths.js`; job assignments are editorial recommendations for the ten position titles currently in the demo, not a claim of company approval or legal certification requirements. Courses are labelled core or supplementary within each recommended path. Three security positions share one path. Unknown custom positions get an explicit empty state.

Sources are the providers' own course pages. Direct links, provider names and language are shown in both Records → Learning & Development and personnel dossiers. No prices, enrollment availability, durations or invented completion records are added.

- Columbia University / Coursera: Construction Project Management, Construction Scheduling, Construction Cost Estimating and Cost Control.
- Coursera: Estimating Fundamentals; Macquarie University / Coursera: Excel Skills for Business: Essentials.
- Autodesk: Foundations of Revit, Introduction to BIM for MEP design.
- ACI University: Concrete Fundamentals.
- IOSH: Managing Safely and Working Safely; delivery language depends on the approved provider.
- Alison: The Basics of Security Guard Work, Fire Safety Awareness, Fundamentals of Professional Cleaning, HVAC Fundamentals: From Electricity Basics to System Mastery.

Each catalogue record contains its canonical source URL. Existing user-added trainings and personnel training records are retained. Saving a recommended course stores only its stable ID in the existing demo's local training records; completion is set only by user action, with the action date in Asia/Tehran. This does not change the demo's browser-only persistence model.

Validation: `node --test tests/learning-paths.test.cjs`; HR navigation, role filters, external links, profile progress and existing-record preservation were also exercised against the actual page scripts in jsdom.
