This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## ⚠️ Important Notes
- **Video Content:** The lessons in this project do not come with any specific `.mp4` video files. If you want to teach a particular AI course (or any other topic), you will need to add and link your own `.mp4` files.
- **Dummy Data:** The hackathons shown in the application are strictly for demonstration purposes. They are dummy hackathons and none of them are real.
- **Environment Setup:** As explained below, make sure you configure your `.env` variables for Supabase and Razorpay before running the app.

## Getting Started

### 🔐 Environment Variables Setup

Before running the project locally, you must set up your environment variables. 

1. Locate the `.env.example` file in the root directory.
2. Rename the file from `.env.example` to `.env.local`.
3. Open `.env.local` in your code editor and fill in the placeholders with your actual keys:

**Supabase Configuration**
- Go to [Supabase](https://supabase.com/) and create a new project.
- Navigate to **Project Settings > API**.
- Copy the **Project URL** and paste it as the value for `NEXT_PUBLIC_SUPABASE_URL`.
- Copy the **anon public key** and paste it as the value for `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

**Razorpay Configuration**
- Go to the [Razorpay Dashboard](https://dashboard.razorpay.com/) and sign up or log in.
- Make sure you are in **Test Mode** (toggle at the top of the dashboard).
- Navigate to **Settings > API Keys** and click **Generate Test Key**.
- Copy the **Key Id** and paste it as the value for `NEXT_PUBLIC_RAZORPAY_KEY_ID`.
- Copy the **Key Secret** and paste it as the value for `RAZORPAY_KEY_SECRET`.

---

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
