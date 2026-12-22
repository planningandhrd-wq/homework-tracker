# Homework Tracker

Tracks each homework video from the PowerPoint to the upload on Ednuva (Daif Academy).

- `index.html`: the whole app. `config.js`: the address of the database.
- GitHub Pages serves this repository as it is: Settings > Pages > Deploy from a branch > `main` / root. There is no build step.
- Supabase project `homework-tracker`: database, sign-in, files, live updates.
- `supabase/migrations`: the database. Roles and the order of the workflow are enforced there, in `act()`.
- `supabase/functions/accounts`: creates accounts and sets new passwords. Passwords are never stored in readable form.

The key in `config.js` is public by design. No secret belongs in this repository.
