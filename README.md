# MenuPro – Restaurant Menu Management System

A frontend-only restaurant menu management project created with HTML5, CSS3 and vanilla JavaScript. It follows the WD-RES-004 internship task brief.

## Features
- Demo login and logout (no backend authentication)
- Dashboard with menu and inventory summary
- Category CRUD (create, edit, delete)
- Menu item CRUD with category, description, price, dietary tag and availability
- Customer-facing digital menu with category filters
- Special price management
- Ingredient inventory tracking and low-stock alerts
- Menu analytics
- CSV report export
- Responsive layout for desktop, tablet and mobile
- Browser LocalStorage persistence; no database required

## Run the project
1. Download and extract the ZIP file.
2. Open the `MenuPro` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Enter any name and email on the demo login screen.

## Data storage
The app stores menu data in browser LocalStorage under `menupro_data_v1`. Login name is stored separately. This is local demo storage, not a secure multi-user database.

## Project structure
- `index.html` – page structure and application sections
- `style.css` – layout, theme, responsive design and components
- `script.js` – CRUD operations, filtering, rendering, LocalStorage and CSV export

## Notes
- Prices use `$` as sample display currency. Change the currency symbol in `script.js` if needed.
- Demo login is not real authentication.
- Data is saved in the browser where the project is opened. Clearing browser site data will clear the saved demo data.
