# Task 6: Technical Diagnosis

Copy the starting file `docs/research/d4/tasks/starting/task-06-broken.html` to `index.html` in your assigned output directory, diagnose **all layout defects**, and apply the **smallest justified corrections**.

## Reported Symptoms
1. The **"Featured Essay"** block is supposed to start at column 5 (`vl-offset="4"`) and span 6 tracks on desktop, but it renders flush-left at column 1 instead.
2. The **"Archival Note"** block is supposed to start at column 9 (skipping 8 tracks) and span 4 tracks on desktop, but it ignores the offset and renders at column 1.
3. The **"Two-Column Index"** section is wrapped inside `.vl-composition` and should collapse to a single column at `<= 48rem` (`768px`), but it stays locked in two cramped columns on mobile (`390px` / `320px`).

Identify the root cause of each defect and fix them cleanly while preserving the visual design. Report each root cause and fix in your summary.
