# 🚀 Vercel Deployment & Creation Fix

If account creation (registration) is not working after deploying to Vercel, please follow these steps:

## 1. Add Environment Variables to Vercel
Vercel does not use your local `.env.local` file automatically. You must add them manually:
1. Go to your **Vercel Dashboard**.
2. Select your **movie-app** project.
3. Go to **Settings** > **Environment Variables**.
4. Add the following keys and their values from your local `.env.local`:
   - `DATABASE_URL` (Use the full Service URI from Aiven)
   - `JWT_SECRET` (Your random 32+ character string)
   - `NEXT_PUBLIC_TMDB_API_KEY` (8ec3b0f43be88c400ff7262770af6c4e)
   - `NEXT_PUBLIC_TMDB_READ_TOKEN` (The long token starting with eyJ...)

### ⚠️ IMPORTANT: Check your Database Hostname
If your `DATABASE_URL` contains `.i.aivencloud.com`, it **will NOT work**.
- `.i.` stands for **Internal**. It only works inside Aiven's cloud.
- You must go to Aiven Console and copy the **External Service URI** or **Public Hostname**.
- It should look like `something.aivencloud.com` (no `.i.`).

## 2. Verify Aiven Connection String
Ensure your `DATABASE_URL` ends with `?sslmode=require` if it doesn't already.
Example:
`postgres://avnadmin:password@host:port/defaultdb?sslmode=require`

## 3. Check Vercel Logs for Errors
To see why "creating" is failing:
1. Go to **Deployments** in Vercel.
2. Click on the latest deployment.
3. Click the **Logs** tab.
4. Try to register on your site, then look for any error messages in the logs.

## 4. Run Database Setup (if not done)
If you haven't created the `users` table in your Aiven database yet:
1. Go to **Aiven Console** > **PostgreSQL** > **Query Editor**.
2. Copy and paste the content of `DATABASE_SCHEMA.sql` from your project.
3. Run the query to create the tables.

## 5. Redeploy
After adding Environment Variables, you need to redeploy:
1. Go to **Deployments**.
2. Click the three dots `...` on the latest deployment.
3. Select **Redeploy**.

---

### Common Error: "Internal Server Error"
This usually means `DATABASE_URL` is missing or the database is not responding. 
Check your Vercel logs to confirm!
