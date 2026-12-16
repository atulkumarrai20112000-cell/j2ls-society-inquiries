# J2LS Society Inquiries

React + Vite frontend demo for the society inquiries assignment. Records are stored in this browser with `localStorage`; there is no backend database yet.

## Run the project

```bash
npm install
npm start
```

Open the local URL shown by Vite in the terminal.

## Files

- `src/main.jsx` — React UI, components, state, filters, sorting, paging, and save behavior.
- `src/data.js` — sample rows and dropdown options. Replace sample rows with your own records here.
- `src/styles.css` — visual design and responsive layout.
- `index.html` — the browser entry point for React.
- `vite.config.js` — enables the React plugin in Vite.

## Read `main.jsx` in order

1. Imports load React hooks, icons, sample data, and CSS.
2. `PAGE_SIZE` sets the number of rows shown on each page.
3. `STORAGE_KEY` is the browser storage name. `loadInquiries()` restores saved rows, or loads sample rows the first time.
4. `SummaryCard` draws one of the count cards; `Sidebar` draws the left navigation.
5. `InquiryForm` collects details and sends a new record to the main screen on submit.
6. `App` holds the records and current search/filter/sort/page values in React state.
7. `visibleRecords` filters the data and sorts the matching rows.
8. `pageRecords` selects the ten rows for the current page.
9. Event functions update filters, sorting, notifications, and the inquiry list.
10. The JSX `return` builds the header, cards, filter controls, table, and pagination.
11. `useEffect` writes record changes into `localStorage`, so adding an inquiry survives a refresh in this browser.
12. `createRoot` mounts the React app into the `root` element in `index.html`.

If you replace the sample data in `src/data.js` and want to discard records already saved in this browser, open the browser developer console and run:

```js
localStorage.removeItem('j2ls-society-inquiries-v2')
```

Then refresh the page. Browser storage is local to this browser; sharing data between computers requires a backend API and database.
