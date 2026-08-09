# GitHub Profile Finder

A simple web application to search and explore GitHub user profiles instantly. Enter a GitHub username to view profile details, follower counts, public repositories, and recently updated repositories.

## Live Demo

[View Live Project](https://web-mini-project-ochre.vercel.app)

## Features

- Search any GitHub user by username
- View profile picture, name, bio, and location
- Display followers, following, and public repository counts
- Show up to 10 recently updated repositories
- Direct link to the user’s full GitHub profile
- Loading indicator while data is being fetched
- User-friendly error message for invalid usernames
- Keyboard shortcut: `Ctrl + K` / `Cmd + K` focuses the search field
- Responsive and clean interface

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- [GitHub REST API](https://docs.github.com/en/rest)
- [Axios](https://axios-http.com/)

## How It Works

1. Type a GitHub username in the search box.
2. Press the search button or hit Enter.
3. The app requests profile data from the GitHub API.
4. It displays the user’s information and latest repositories.

## Project Structure

```text
├── index.html
├── style.css
├── script.js
└── README.md
