Minimal Form Builder scaffold (frontend + backend)

How to run:

Frontend:
  cd form-builder-frontend
  npm install
  # ensure tailwind build config if you want styling real; for quick test you can skip Tailwind build
  npm run dev

Backend:
  cd form-builder-backend
  npm install
  # ensure MongoDB is running on localhost or set MONGO_URI env var
  node index.js

Notes:
 - Frontend expects backend API at http://localhost:5000/api by default.
 - This scaffold implements a simple editor and renderer for the three question types.
 - For Cloze blanks, the editor uses double-underscore markers: wrap a word like __brown__ to mark it as a blank.
 - This is a minimal working seed. Extend as needed: image upload integration, richer drag/drop libraries, authentication, validation.
