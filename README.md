# Name Constellation — Version 1

A simple, responsive, browser-only name visualization inspired by the supplied black-and-gold reference image.

## Run it
1. Extract the ZIP file.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
3. Type a name and press **Generate**.
4. Use **Download SVG** to save the generated circular constellation.

No installation, backend, API key, database, or build step is required.

## Files
- `index.html` — page structure
- `style.css` — responsive black-and-gold styling
- `script.js` — alphabet layout, name parsing, connecting lines, and SVG export

## Version 1 behavior
- Uses A–Z arranged clockwise, starting with A at the top.
- Connects each letter in the entered name in sequence.
- Repeated letters are preserved in the path.
- Spaces, numbers, and punctuation are ignored for the plotted sequence.
- Supports names containing 1–12 alphabetic characters.
- Includes a 12-slot letter sequence display.

## Notes
The Google Fonts import uses Cinzel and Inter when internet access is available. The page still works offline using Georgia and Arial fallback fonts.
