# URL Shortener Application

A full-stack web application that allows users to create short, shareable URLs with user authentication and persistent storage.

## 🎯 Features

- **URL Shortening**: Convert long URLs into short, easy-to-share links
- **User Authentication**: Sign up and login functionality with secure session management
- **Responsive UI**: Modern, mobile-friendly interface built with Bootstrap 5
- **URL Redirect**: Auto-redirect from short URLs to original long URLs
- **Copy to Clipboard**: Quick copy functionality for sharing short URLs
- **Form Validation**: Client-side and server-side validation for all forms

## 🛠️ Tech Stack

**Backend:**
- Node.js with Express.js
- MongoDB for data persistence
- UUID for generating unique short IDs
- EJS for server-side templating

**Frontend:**
- HTML5 & CSS3
- Bootstrap 5 for responsive design
- Vanilla JavaScript for interactivity

## 📁 Project Structure

```
ShortenUrl/
├── controllers/          # Business logic
│   ├── url.js           # URL shortening logic
│   └── user.js          # User authentication logic
├── routes/              # API endpoints
│   ├── staticRoute.js   # Static page routes
│   ├── url.js           # URL routes
│   └── user.js          # User routes
├── services/            # Helper functions
│   └── auth.js          # Session management
├── views/               # EJS templates
│   ├── home.ejs         # Landing page
│   ├── login.ejs        # Login page
│   ├── signup.ejs       # Sign up page
│   └── header.ejs       # Shared header
├── models/              # Database schemas
│   ├── url.js           # URL schema
│   └── user.js          # User schema
├── connect.js           # MongoDB connection
├── index.js             # Main server file
└── package.json         # Dependencies

```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ShortenUrl
```

2. Install dependencies
```bash
npm install
```

3. Start MongoDB
```bash
mongod
```

4. Start the server
```bash
npm start
```

5. Open your browser and visit
```
http://localhost:3000
```

## 📝 API Endpoints

### URL Routes
- **POST /url** - Create a short URL
  - Body: `{ url: "https://example.com" }`
  - Returns: `{ shortId: "ABC123", longUrl: "https://example.com" }`

- **GET /:shortId** - Redirect to original URL
  - Redirects to the long URL associated with the short ID

### User Routes
- **POST /user/signup** - Register a new user
  - Body: `{ name: "John", email: "john@example.com", password: "password" }`

- **POST /user/login** - Login user
  - Body: `{ email: "john@example.com", password: "password" }`

### Static Routes
- **GET /** - Home page
- **GET /signup** - Sign up page
- **GET /login** - Login page

## 🔐 Security Features

- Input validation on all forms
- Password strength indicator during signup
- Session-based authentication
- Error handling with user-friendly messages

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px and above)
- Tablet (768px to 1920px)
- Mobile (320px to 768px)

## 🎨 UI/UX Features

- Modern gradient backgrounds
- Smooth transitions and animations
- Icon-based input fields
- Password visibility toggle
- Real-time form validation
- Copy-to-clipboard buttons
- Responsive navbar

## 📦 Dependencies

- `express` - Web framework
- `mongodb` - Database driver
- `mongoose` - ODM for MongoDB
- `uuid` - Unique ID generation
- `ejs` - Server-side templating

## 🔄 Workflow

1. User visits home page and enters a long URL
2. Server generates a unique short ID
3. Short URL is created and displayed (no login required for basic usage)
4. User can sign up/login to save their URLs
5. Short URL redirects to original URL when accessed

## 📄 License

MIT License - feel free to use this project for personal or educational purposes.

## 👤 Author

Created with ❤️ for URL shortening made easy!

---

**Version:** 1.0.0  
**Last Updated:** March 5, 2026
