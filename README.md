# Book Library App

A personal book library built with React and the Google Books API.  
This app allows users to search for books, save them to a local library, and manage reading status.

## Features

- Search books using the Google Books API
- Add books to a personal library
- Mark books as favorite, reading, or to-read
- Remove books from the library
- View a book directly using its Google Books ID
- Persist library data using localStorage
- Client-side routing with React Router

## Pages

- **Home (`/`)** – Explains how the app works and how to use it
- **Search (`/search`)** – Search for books and add them to the library
- **Library (`/library`)** – View and manage saved books
- **Book Details (`/library/:id`)** – View a book directly by its Google Books ID
- **Favorites (`/favorites`)** – Save and manage favorited books
- **Error (`/ANYTHING_ELSE`)** – A page that handles pages/urls that dont exist

## Direct Book Access

Books can be accessed directly using a URL parameter: /library/BOOK_ID
Example: /library/zyTCAlFPjgYC

The app fetches and displays the book automatically.

## Tech Stack

- React (Vite)
- React Router
- Context API
- Custom Hooks
- Google Books API
- LocalStorage


## Live Site:
https://nachar99.github.io/React-Library-App/
