# URL Shortener

A backend-focused web application that converts long URLs into short, shareable links.
This project demonstrates backend development using Node.js, Express.js, and MongoDB.

---

## Features

* Generate short and unique URLs for long links
* Redirect short URLs to their original destination
* Store URL mappings in a database
* Simple and efficient backend API

---

## Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Other Tools:** Git, GitHub

---

## How It Works

1. A user submits a long URL.
2. The server generates a unique short identifier.
3. The original URL and short ID are stored in the database.
4. When the short URL is accessed, the server redirects the user to the original link.

---

## Installation

Clone the repository:

```
git clone https://github.com/yourusername/url-shortener.git
```

Navigate to the project folder:

```
cd url-shortener
```

Install dependencies:

```
npm install
```

Start the server:

```
npm start
```

---

## Example Usage

Input URL:

```
https://example.com/some/very/long/url
```

Generated short URL:

```
http://localhost:3000/abc123
```

Accessing the short URL redirects the user to the original website.

---

## Learning Goals

This project was built to practice:

* Backend development with Node.js and Express
* REST API design
* Database integration with MongoDB
* Handling URL redirection

---

## Author

**Priya Raj Laxmi**

