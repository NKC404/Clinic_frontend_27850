# Clinic_frontend_27850

React (Vite) frontend for the Clinic Spring Boot API. It has one page, **Offices**, to list, add,
search and delete offices.

## Requirements

- Node.js 20.19 or newer (`node -v`)
- npm (`npm -v`)
- The Clinic backend must be running. The API address is the `API` line at the top of
  `src/components/Office.jsx`, it must match the backend port.

## Run

From the frontend folder (the one that contains `vite.config.js`):

```bash
npm install                 # install the dependencies, including axios
npm run dev                 # start the frontend
```

The page is ready on <http://localhost:5173> when the console shows `ready`.

## Use the Offices page

1. The list of all offices loads when the page opens.
2. **Add**: type the office name and number, then click **Save**.
3. **Search**: type a name or a number in the search box, the list filters while you type.
4. **Delete**: click **Delete** on a row and confirm. The list refreshes.
5. **Update** is only a button for now, it will be implemented in the next class.

## Project structure

```
src/
├── components/
│   └── Office.jsx     # offices page (list, search, save, delete)
├── App.jsx            # renders the Office component
├── index.css          # styles
└── main.jsx           # entry point
```

## Stop

Press `Ctrl + C` in the terminal where `npm run dev` is running.
