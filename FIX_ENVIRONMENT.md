# 🔧 Fix Internal Server Error - Environment Setup

The "Internal server error" during login/registration is caused by missing database credentials in your environment variables.

## 🚨 **IMMEDIATE FIX REQUIRED:**

### 1. Update Your .env.local File

Replace the placeholder values with your actual Aiven database credentials:

```env
# Database Configuration - REPLACE WITH YOUR ACTUAL CREDENTIALS
DATABASE_URL=postgresql://YOUR_ACTUAL_USERNAME:YOUR_ACTUAL_PASSWORD@kafka-35c8cf21-sadiyabanu578-e7cf.d.aivencloud.com:13805/YOUR_ACTUAL_DATABASE_NAME

# JWT Configuration - GENERATE A REAL SECRET
JWT_SECRET=your_real_32_character_random_secret_here

# TMDB API Configuration (these are correct)
NEXT_PUBLIC_TMDB_API_KEY=8ec3b0f43be88c400ff7262770af6c4e
NEXT_PUBLIC_TMDB_READ_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZWMzYjBmNDNiZTg4YzQwMGZmNzI2Mjc3MGFmNmM0ZSIsIm5iZiI6MTc3MTM4OTk2NS4wMjU5OTk4LCJzdWIiOiI2OTk1NDQwZDQ4YzkxN2NkMjI2ZjdiNDMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.N7v8CrTQjGzfSR9l8s9l59DLi9Jhg7Ugq_7KFT_lgzs
```

### 2. Get Your Aiven Credentials

1. Go to your Aiven Console
2. Find your PostgreSQL service
3. Click on "Connection information"
4. Copy these values:
   - **Username** (not "username")
   - **Password** (not "password") 
   - **Database name** (not "database_name")

### 3. Generate JWT Secret

Run this command and paste the output:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Example Final .env.local

```env
DATABASE_URL=postgresql://avnadmin:your_password_here@kafka-35c8cf21-sadiyabanu578-e7cf.d.aivencloud.com:13805/defaultdb
JWT_SECRET=a1b2c3d4e5f6789012345678901234567890ab
NEXT_PUBLIC_TMDB_API_KEY=8ec3b0f43be88c400ff7262770af6c4e
NEXT_PUBLIC_TMDB_READ_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZWMzYjBmNDNiZTg4YzQwMGZmNzI2Mjc3MGFmNmM0ZSIsIm5iZiI6MTc3MTM4OTk2NS4wMjU5OTk4LCJzdWIiOiI2OTk1NDQwZDQ4YzkxN2NkMjI2ZjdiNDMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.N7v8CrTQjGzfSR9l8s9l59DLi9Jhg7Ugq_7KFT_lgzs
```

### 5. Setup Database Tables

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

## 🔄 **After Fixing Environment:**

1. **Stop any running Next.js processes**
2. **Restart the app**: `npm run dev`
3. **Clear browser cache**
4. **Try registering a new user**

## 🐛 **Common Issues & Solutions:**

**"Database connection failed"**
- Check DATABASE_URL format
- Verify Aiven credentials
- Ensure database is running

**"JWT secret invalid"**
- Generate a new random secret
- Make sure it's 32+ characters

**"User already exists"**
- Try a different email/user_id
- Check database for existing users

## 🧪 **Test the Fix:**

1. Visit http://localhost:3000
2. Should redirect to login
3. Try registering with:
   - user_id: testuser
   - name: Test User
   - email: test@example.com
   - password: password123

If registration works, the issue is fixed! 🎉

## 📞 **Still Having Issues?**

1. Check browser console (F12) for specific error messages
2. Check terminal output for server errors
3. Verify all environment variables are set correctly
4. Make sure database tables exist

The most common cause is placeholder environment variables - replace them with your actual Aiven credentials!
