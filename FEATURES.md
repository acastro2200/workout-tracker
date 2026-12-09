# Forge training lab: feature roadmap

## Shipped in foundation v0.1
- IndexedDB local data storage and adaptive light/dark mode
- 80+ seeded exercises and custom exercise creation, editing and archival
- Editable push, pull, legs, and rehabilitation templates; custom splits by reusable templates
- Live workouts, percentage completion, set checkmarks, weight, reps, RIR, warmup/drop tagging, rest timer, notes, pain/fatigue
- Previous workout autofill and simple double-progression suggestions
- Usage-aware, muscle/pattern-aware substitution rankings and gym equipment profiles
- Weekly set tracking, workout history editing, calendar planning, recovery elapsed-time dashboard
- Progress charts, strength estimation, one-rep-max calculator, exercise rotation statistics
- Manual nutrition, body measurements and locally stored progress photos
- Deload mode and JSON/CSV export and JSON restore including progress photos

## Planned improvements
- ZIP backup option and stronger schema/version validation with conflict-aware import
- Full calendar CRUD including deletion/rescheduling of planned workouts
- Actual logged training split scheduling and missed-workout detection
- Progression suggestions accounting for all sets and RIR, adjustable increments and equipment constraints
- More detailed fractional volume model with user-configurable direct/indirect weights and targets
- Supersets/circuits, dropset groups and timer notification support
- More robust rehabbing pain tracking and trend charts
- Nutrition targets, custom saved foods, recipe builder and micro-nutrient support
- Measurement graphs, multiple photo comparisons and storage quotas
- PWA service worker + offline install flow and GitHub Pages Actions deployment
- Automated tests and accessibility audit

## Privacy
Data lives in browser IndexedDB and is not uploaded to GitHub. Different browsers/devices have separate histories. Export regularly. Progress photos are included in JSON backups; treat backup files as private.
