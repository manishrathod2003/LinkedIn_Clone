# LinkedIn Clone - Social Media Platform

A full-stack social media web application similar to LinkedIn where users can sign up, log in, create posts, and interact with posts from other users.

## 🚀 Features

### Core Features
- **User Authentication**: Secure signup and login system with JWT tokens
- **Create Posts**: Users can share text-based posts
- **View Feed**: See all posts from registered users in reverse chronological order
- **User Profile**: Display user information and their posts

### Bonus Features
- **Like Posts**: Users can like posts with real-time counter updates
- **Comment System**: Add comments on any post
- **Edit Posts**: Users can edit their own posts
- **Delete Posts**: Users can delete their own posts
- **Profile Page**: Dedicated profile page showing user info and all their posts
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

### Frontend
- **React.js** (with Vite for faster builds)
- **React Router** for navigation
- **Axios** for API calls
- **CSS3** for styling

### Backend
- **Node.js**
- **Express.js** for REST API
- **MongoDB** for database
- **Mongoose** for database modeling
- **JWT** for authentication
- **bcryptjs** for password hashing

## 📁 Project Structure

```
linkedin-clone/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Feed.jsx
    │   │   └── Profile.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── CreatePost.jsx
    │   │   └── PostCard.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── .env
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### Backend Setup

1. **Create backend folder and initialize**
```bash
mkdir linkedin-clone-backend
cd linkedin-clone-backend
npm init -y
```

2. **Install dependencies**
```bash
npm install express mongoose cors bcryptjs jsonwebtoken dotenv
npm install --save-dev nodemon
```

3. **Create `.env` file**
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. **Get MongoDB connection string**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Click "Connect" → "Connect your application"
- Copy the connection string and replace `<password>` with your database password
- Paste in `.env` file

5. **Start backend server**
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Create React app with Vite**
```bash
npm create vite@latest linkedin-clone-frontend -- --template react
cd linkedin-clone-frontend
```

2. **Install dependencies**
```bash
npm install
npm install axios react-router-dom
```

3. **Create folder structure**
```bash
mkdir src/pages src/components
```

4. **Create `.env` file in frontend root**
```
VITE_API_URL=http://localhost:5000
```

5. **Copy all the provided files** into their respective folders

6. **Start frontend**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🌐 Deployment Guide

### Deploy Backend (Railway/Render)

#### Using Railway:
1. Go to [Railway.app](https://railway.app/)
2. Click "New Project" → "Deploy from GitHub"
3. Select your backend repository
4. Add environment variables in Railway dashboard:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`
5. Railway will automatically deploy

#### Using Render:
1. Go to [Render.com](https://render.com/)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variables
7. Click "Create Web Service"

### Deploy Frontend (Vercel/Netlify)

#### Using Vercel:
1. Go to [Vercel.com](https://vercel.com/)
2. Import your frontend repository
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variable:
   - `VITE_API_URL=your_deployed_backend_url`
7. Deploy

#### Using Netlify:
1. Go to [Netlify.com](https://www.netlify.com/)
2. Drag and drop your `dist` folder (after running `npm run build`)
   OR connect GitHub repository
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variable in Site settings:
   - `VITE_API_URL=your_deployed_backend_url`
5. Deploy

**Important**: After deployment, update the frontend `.env` file with your deployed backend URL.

## 🎯 How to Use

1. **Visit the website** - You'll see the login page
2. **Create an account** - Click "Sign up" and enter your details
3. **Log in** - Use your credentials to log in
4. **Create a post** - Write something in the text box and click "Post"
5. **Interact** - Like and comment on posts
6. **View profile** - Click on "Profile" to see your posts
7. **Edit/Delete** - Click edit or delete on your own posts
8. **Log out** - Click the logout button when done

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `PUT /api/posts/:id/like` - Like a post
- `POST /api/posts/:id/comment` - Comment on post

### User
- `GET /api/users/profile` - Get user profile

## 🎨 Design Features

- **Clean and modern UI** inspired by LinkedIn
- **Responsive design** works on mobile and desktop
- **Smooth animations** and transitions
- **Color scheme**: Professional blue and purple gradients
- **User-friendly** interface with intuitive navigation

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes
- Input validation
- CORS enabled for cross-origin requests

## 🐛 Troubleshooting

### Backend not connecting to MongoDB
- Check your MongoDB connection string
- Ensure IP whitelist includes your IP or use 0.0.0.0/0
- Verify database password

### Frontend can't reach backend
- Check CORS settings in backend
- Verify API_URL in frontend .env
- Ensure backend is running

### Deployment issues
- Clear build cache
- Check environment variables
- Verify build commands

## 📧 Submission

- **GitHub Repository**: [Your GitHub Repo Link]
- **Live Demo**: [Your Deployed App Link]
- **Backend URL**: [Your Backend API URL]

## 👨‍💻 Developer

Built with ❤️ for AppDost Internship Assignment

---

## 📄 License

This project is created for educational purposes as part of an internship assignment.