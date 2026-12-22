# 📚 ReadJourney

**ReadJourney** is a web app for people who love reading. Find new books in the recommended list, build your own library and track your reading: log every session, keep a reading diary and watch your progress in statistics.

## ✨ Features

- 🔐 **Sign up and log in.** Forms are validated, the session is kept between visits and tokens refresh on their own.
- 🏠 **Recommended books.** Browse the list page by page, filter it by title and author, and add a book to your library in one click.
- 📖 **My library.** Add your own books, filter them by status (unread, in progress, done) and remove the ones you no longer need.
- ⏱️ **Reading mode.** Start and stop a reading session with the page you are on.
- 📝 **Diary and statistics.** See every reading session and how much of the book is done.
- 📱 **Responsive layout** for mobile, tablet and desktop.

## 🛠️ Tech stack

| Area         | Tools                                      |
| ------------ | ------------------------------------------ |
| Core         | React 19, TypeScript, Vite                 |
| Routing      | React Router 7 (public and private routes) |
| State        | Redux Toolkit, React Redux, Redux Persist  |
| Forms        | React Hook Form, Zod                       |
| UI           | KodaJetic (components, styles and icons)   |
| Code quality | ESLint, Prettier, React Compiler           |

## 🔗 Links

- 🎨 **Design:** [Figma mockup](https://www.figma.com/file/z3m0rdBcEfLTJUBDkAKhWQ/BOOKS-READING?type=design&node-id=18743%3A4973&mode=design&t=Hi1KTaUJMogWXZzz-1)
- ⚙️ **Backend:** [API documentation (Swagger)](https://readjourney.b.goit.study/api-docs/)

## 📁 Project structure

```
src/
├── api/          # HTTP client and requests for auth and books
├── assets/       # Icons and images
├── components/   # UI pieces, grouped by feature
│   ├── Auth/         # Login and registration forms
│   ├── BookCard/     # Book card, cover and book dialog
│   ├── Dashboard/    # Side panel with filters
│   ├── Header/       # Top bar with navigation
│   ├── Layout/       # Page frame for signed-in users
│   ├── MyLibrary/    # User's library and its filters
│   └── Reading/      # Reading form, diary and statistics
├── data/         # Helpers for reading data
├── hooks/        # Custom hooks (useMediaQuery)
├── pages/        # Route pages: Home, Library, Reading, Login, Registration, 404
├── redux/        # Store, auth and books slices, thunks and selectors
├── routes/       # Router and route guards
└── main.tsx      # App entry point
```

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # build for production
npm run check    # lint, format check and type check
```

## 👤 Author

**Yaroslav Terno**
