# StreamFlix - Quick Setup Guide

## 🚀 Get Your App Running in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Create `.env.local` file in the root directory:

```env
# Database Configuration - Replace with your Aiven credentials
DATABASE_URL=postgresql://YOUR_USERNAME:YOUR_PASSWORD@kafka-35c8cf21-sadiyabanu578-e7cf.d.aivencloud.com:13805/YOUR_DATABASE_NAME

# JWT Configuration - Generate a random secret
JWT_SECRET=your_random_32_character_secret_here

# TMDB API Configuration (already provided)
NEXT_PUBLIC_TMDB_API_KEY=8ec3b0f43be88c400ff7262770af6c4e
NEXT_PUBLIC_TMDB_READ_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZWMzYjBmNDNiZTg4YzQwMGZmNzI2Mjc3MGFmNmM0ZSIsIm5iZiI6MTc3MTM4OTk2NS4wMjU5OTk4LCJzdWIiOiI2OTk1NDQwZDQ4YzkxN2NkMjI2ZjdiNDMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.N7v8CrTQjGzfSR9l8s9l59DLi9Jhg7Ugq_7KFT_lgzs
```

### 3. Setup Database
Execute this SQL in your Aiven PostgreSQL database:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_user_id ON users(user_id);
CREATE INDEX idx_users_email ON users(email);
```

### 4. Generate JWT Secret
Run this command and paste the output:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Run the App
```bash
npm run dev
```

Visit http://localhost:3000

## 🎬 Test Your App

1. **Register**: Create a new account
2. **Login**: Sign in with your credentials
3. **Browse**: Check out the movie carousels
4. **Search**: Try searching for movies
5. **Filter**: Use the genre and rating filters

## 🔧 Aiven Database Setup

1. Go to your Aiven console
2. Find your PostgreSQL service
3. Get the connection details:
   - Host: `kafka-35c8cf21-sadiyabanu578-e7cf.d.aivencloud.com`
   - Port: `13805`
   - Username: (from your Aiven console)
   - Password: (from your Aiven console)
   - Database: (from your Aiven console)

4. Construct your DATABASE_URL:
```
postgresql://username:password@kafka-35c8cf21-sadiyabanu578-e7cf.d.aivencloud.com:13805/database_name
```

## 🎨 Features Included

✅ Glassmorphic design throughout
✅ User registration & login
✅ JWT authentication
✅ Movie carousels (Trending, Popular, Top-Rated)
✅ Movie search functionality
✅ Advanced filtering (genre, rating, year)
✅ Movie details modal
✅ Responsive design
✅ TMDB API integration

## 🐛 Troubleshooting

**Database Connection Error**
- Check your DATABASE_URL format
- Verify Aiven credentials
- Ensure database is running

**TMDB API Error**
- API keys are already included
- Check internet connection
- TMDB might be rate limiting (wait a moment)

**Build Errors**
- Run `npm install` again
- Clear node_modules and reinstall
- Check Node.js version (18+)

## 📱 What You'll See

1. **Login Page**: Beautiful glassmorphic login form
2. **Home Page**: Netflix-style interface with hero section
3. **Movie Carousels**: Horizontal scrolling movie lists
4. **Search & Filter**: Advanced movie discovery
5. **Movie Modal**: Detailed movie information

Enjoy your StreamFlix app! 🎉
