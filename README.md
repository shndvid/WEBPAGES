# Tulong Together — Local Donation Center

A simple, senior-friendly donation website built with HTML, CSS, and JavaScript.

## Main features
- Demo login screen with a separate admin demonstration login
- Large Food, Clothing, and Essentials donation buttons
- Donation request form with quantity, estimated people helped, pickup or self-delivery
- Pickup address, preferred date, and time fields when pickup is selected
- Admin dashboard to review requests and update their status
- Confirmed distribution schedule publishing
- Basic impact estimates and downloadable CSV report
- Mobile-friendly navigation and readable buttons

## Demo access
- Donor: enter any email and a password of at least 6 characters.
- Admin email: `admin@tulongtogether.demo`
- Admin password: `admin123`

**Important:** This login is only a front-end classroom demonstration. It is not secure authentication. The demo saves donation requests and schedules in the current browser's local storage. Data is not shared with other devices, browsers, or the website owner, and clearing browser data may erase it. Do not enter real personal information.

## Before real public use
GitHub Pages only hosts static files. It does not provide a secure database, private admin accounts, or a backend for receiving donation forms. Before using this with real donors:
1. Connect a secure backend such as Firebase Authentication and Firestore, or another approved server.
2. Add database security rules so only authorized staff can read and manage donor records.
3. Replace the demo login with secure authentication. Change all demonstration credentials.
4. Confirm the official email, phone number, center address, and donation procedures.
5. Add a privacy notice and collect only the information the center truly needs.
6. Test the forms and admin workflow with sample data before launch.

## Files
- `index.html` — website structure and forms
- `style.css` — responsive styling and accessibility
- `script.js` — demo login, browser storage, request statuses, schedules, and CSV export

## GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub will show the published website address when deployment completes.
