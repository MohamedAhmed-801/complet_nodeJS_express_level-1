# Express User Directory

A small CRUD application for managing a list of people: add, view, edit, delete and search records, with a Bootstrap interface and a light and dark theme. Built with Express, MongoDB and server-rendered EJS views.

## Features

- List all records on the home page, with timestamps
- Add a record with first name, last name, email, phone, age, country and gender
- View a single record
- Edit a record and save the changes
- Delete a record from the list page
- Search by first or last name, case insensitive, using a regular expression query
- Light and dark theme toggle that persists in the browser

## Stack

- Node.js and Express 4
- MongoDB with Mongoose
- EJS templates with partials for the navbar, sidebar and theme switch
- Bootstrap 5 with Bootstrap Icons
- method-override for PUT and DELETE from HTML forms
- moment for date formatting

## Repository structure

```text
.
|-- app.js                    server entry, database connection, port 5000
|-- router/
|   |-- allRoutes.js          index, view, edit, delete, search
|   `-- addUser.js            add form and submit
|-- controllers/
|   `-- userControllers.js    request handlers
|-- models/
|   `-- customerSchema.js     Mongoose schema
|-- views/                    EJS templates
`-- public/                   CSS, JavaScript and Bootstrap assets
```

## Getting started

```bash
npm install
```

Set the database connection string in your environment:

```bash
export MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/<database>"
```

Start the server:

```bash
node app.js
```

Open `http://localhost:5000`.

Note: `package.json` currently points `npm start` at `./bin/www`, which is not in the repository. Until that is fixed, run `node app.js` or update the start script.

## Screenshots

<!-- Slot: add one screenshot of the list page and one of the add form (docs/list.png, docs/add.png). -->

## Next steps

- Move the connection string out of `app.js` into an environment variable
- Add server-side validation for the email and phone fields
- Add pagination once the collection grows
