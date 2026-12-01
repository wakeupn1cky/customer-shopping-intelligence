# Customer Shopping Intelligence — Frontend

A responsive, ChatGPT-inspired cyberpunk frontend built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure
- `style.css` — styling, responsive layout and subtle animated gradient background
- `script.js` — search UI, suggestions, local search history, sidebar and profile interactions

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

No build tools or package installation are required.

## Current functionality
- Responsive sidebar with search history
- Search history stored in browser `localStorage`
- Search suggestions
- Search workspace preview
- User profile menu placeholder
- Light/dark appearance toggle
- Pause/resume subtle background motion
- Reduced-motion support via the operating system preference

## Important: backend/authentication are not connected yet
The search action currently saves the query and opens a results preview. It does not retrieve live products. Connect the form in `script.js` to your FastAPI `/search` endpoint.

The displayed Jordan Davis profile is placeholder content. Replace it with the authenticated user's name and avatar when Supabase Auth is integrated. Do not put private API keys in frontend JavaScript.

## Design notes
The background uses CSS gradients and a slowly drifting ambient glow. It deliberately does not use a large moving background image, and users can pause motion from the top bar.
