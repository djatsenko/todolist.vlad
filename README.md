# Todo List Client (React)

Client application for the `demo2.z-bit.ee` to-do API assignment.

## Features

- user registration
- login and logout
- fetch tasks from server
- create task
- edit task (title, description, done status)
- delete task

All data is stored on the assignment server, so the same account is available across devices.

## Tech Stack

- React 18
- React Router
- MUI
- Formik + Yup

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm start
```

3. Open:

`http://localhost:3000`

## Production Build

```bash
npm run build
```

## API Notes

- base server: `http://demo2.z-bit.ee`
- in development, requests use CRA proxy (`/users`, `/tasks`)
- access token is stored in `localStorage` (`access_token`)



## Assignment Source

- https://github.com/timotr/harjutused/blob/main/hajusrakendused/todo-client.md
