# 🎬 StreamFlix – Subscription-Based OTT Platform

A full-stack **Subscription-Based OTT (Over-The-Top) Streaming Platform** built using **Spring Boot, MySQL, HTML, CSS, and JavaScript**. The application allows users to browse movies, subscribe to premium plans, and watch content based on their subscription level.

## 🌐 Live Demo

**Frontend:** https://streamflix-vedioplattform.netlify.app/

**Backend API:** https://example.up.railway.app - like this url you can see after deployed the backend

---

## 📸 Screenshots

### 🏠 Home Page

![Home Page](screenshots/home.png)

### 🎬 Movies Page

![Movies Page](screenshots/movies.png)

### 🔐 Login Page

![Login Page](screenshots/login.png)

### 💳 Subscription Plans

![Subscription](screenshots/subscription.png)

### 🛠️ Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)
---

# ✨ Features

### 👤 User Features

- User Registration & Login
- Browse Movies
- Movie Search
- Movie Details Page
- Watch Movies
- Subscription Plans
- Profile Management
- Session Management
- Responsive Design

### 💳 Subscription Plans

- Free
- Basic
- Premium

Movie access is controlled according to the user's active subscription plan.

### 🛠️ Admin Features

- Admin Login
- Add Movies
- Update Movies
- Delete Movies
- Manage Users
- Manage Subscriptions
- Dashboard

---

# 🏗️ Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

## Backend

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs

## Database

- MySQL

## Deployment

- **Frontend:** Netlify
- **Backend:** Railway
- **Database:** Railway MySQL
  
---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/your-username/StreamFlix.git
```

---

## 2. Backend

Configure your database inside:

```properties
application.properties
```

Run the project

```bash
./mvnw spring-boot:run
```

---

## 3. Frontend

Simply open

```
index.html
```

or use

```
Live Server
```

---

# 🚀 API Endpoints

## Authentication

```
POST /users/register
POST /users/login
```

## Movies

```
GET /movies
GET /movies/{id}
POST /movies
PUT /movies/{id}
DELETE /movies/{id}
```

## Subscription

```
GET /subscriptions
POST /subscriptions
```

---

# 💾 Database

Main tables include:

- Users
- Movies
- Subscription
- Watch History

---

# 🔒 Authentication

- Session-based login
- Admin Authentication
- Subscription validation before streaming premium content

---

# 🌍 Deployment

### Frontend

Netlify

### Backend

Aws EC2

### Database

Railway MySQL

---

# 🎯 Future Enhancements

- JWT Authentication
- Email Verification
- Password Reset
- Movie Categories
- Watchlist
- Favorites
- Ratings & Reviews
- Payment Gateway Integration
- Recommendations
- Dark Mode
- Multi-language Support

---

# 🧪 Testing

- CRUD Operations
- API Testing using Postman
- Responsive UI Testing

---

# 👨‍💻 Author

**Cherukumudi Bramhendra**

- GitHub: https://github.com/Bramhendra-C
- LinkedIn: https://www.linkedin.com/in/cherukumudi-bramhendra/

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

## 📜 License

This project is developed for educational and portfolio purposes.
