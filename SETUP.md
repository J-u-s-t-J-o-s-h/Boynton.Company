# Boynton Company - Local Setup Guide

This guide will walk you through setting up the Boynton Holdings Command Network Interface on your local machine for testing before deploying to production.

---

## Step 1: Install Dependencies

First, make sure you have Node.js 18+ installed on your machine.

```bash
# Verify Node.js version
node --version  # Should be 18.0.0 or higher

# Install project dependencies
npm install
```

This will install:
- Next.js 14.2
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- Supabase client
- Lucide React icons

---

## Step 2: Set Up Supabase Backend

### 2.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - **Name:** `boynton-company`
   - **Database Password:** (create a strong password)
   - **Region:** Choose closest to your target audience
   - **Pricing Plan:** Free tier is sufficient for testing

### 2.2 Create Database Table

Once your project is created:

1. Go to **SQL Editor** in the left sidebar
2. Click "New Query"
3. Paste and run this SQL:

```sql
-- Create access_requests table
create table access_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  affiliation text not null,
  reason text not null,
  status text default 'pending' check (status in ('pending', 'approved', 'denied')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table access_requests enable row level security;

-- Policy: Allow anyone to submit access requests (insert)
create policy "Allow public inserts" on access_requests
  for insert with check (true);

-- Policy: Only authenticated users can read requests
create policy "Allow authenticated reads" on access_requests
  for select using (auth.role() = 'authenticated');

-- Create index for faster queries
create index access_requests_created_at_idx on access_requests(created_at desc);
create index access_requests_status_idx on access_requests(status);
```

### 2.3 Get API Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** in the settings menu
3. Copy these two values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

### 2.4 Configure Environment Variables

1. Copy the example environment file:

```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** Never commit `.env.local` to git! It's already in `.gitignore`.

---

## Step 3: Run Development Server

Start the Next.js development server:

```bash
npm run dev
```

You should see:

```
   ▲ Next.js 14.2.0
   - Local:        http://localhost:3000
   - Ready in 2.5s
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Step 4: Test All Features

### 4.1 Navigation
- Click the **menu icon** (top-right) to open command bar
- Verify system status indicators show: `SYS: ONLINE`, `NODES: 4 ACTIVE`, `CLEARANCE: LEVEL 1`
- Test navigation links — they should smoothly scroll to sections

### 4.2 Landing Sequence
- Verify "BOYNTON" text animates in with glow effect
- Check particle field is visible and animating
- Confirm scroll indicator appears at bottom

### 4.3 Mission Section
- Hover over each subsidiary card (Boynton Dynamics, AeroScout, RegsGPT)
- Verify descriptions expand on hover
- Check icons rotate on hover

### 4.4 Ecosystem Visualization
- Watch orbital nodes rotate around center
- Click on each subsidiary node
- Verify detail overlay appears with information
- Close overlay and test another node

### 4.5 Statement Section
- Verify wireframe background animates
- Check text gradient effect on "others say can't be built"
- Confirm metrics display correctly

### 4.6 Access Form
- Fill out the form:
  - Name: "Test User"
  - Affiliation: "Test Company"
  - Reason: "Testing the access request system"
- Click "SUBMIT FOR REVIEW"
- Should show loading state, then success message
- Check Supabase dashboard to verify entry was created

### 4.7 Visual Effects
- Verify noise overlay is visible but subtle
- Check for scanline effect (subtle horizontal line moving down screen)
- Test cursor tracking spotlight in Statement section
- Confirm all animations run smoothly (60fps)

---

## Step 5: Build for Production

Before deploying, test the production build locally:

```bash
# Create optimized production build
npm run build

# Run production server
npm run start
```

Check for:
- No build errors or warnings
- All pages load correctly
- Animations still perform well
- Forms still work

---

## Step 6: Verify Supabase Data

1. Go to your Supabase dashboard
2. Navigate to **Table Editor**
3. Click on `access_requests` table
4. You should see your test submission(s)
5. Verify all fields are populated correctly

---

## Troubleshooting

### Issue: "Cannot read properties of undefined"
- Make sure you ran `npm install` completely
- Delete `node_modules` and `.next` folders, then run `npm install` again

### Issue: Form submission fails
- Check `.env.local` has correct Supabase credentials
- Verify Supabase table was created successfully
- Check browser console for specific error messages
- Ensure RLS policies are set up correctly

### Issue: Animations are choppy
- Close other resource-intensive applications
- Try in different browser (Chrome/Edge recommended)
- Check if hardware acceleration is enabled in browser settings

### Issue: Styles not loading
- Clear browser cache
- Delete `.next` folder and restart dev server
- Verify `tailwind.config.js` is properly configured

### Issue: Module not found errors
- Run `npm install` again
- Check that all imports match the actual file paths
- Verify TypeScript paths are configured correctly in `tsconfig.json`

---

## Environment Variables Reference

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anonymous key | Supabase Dashboard → Settings → API |

**Note:** Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Never put secrets here!

---

## Performance Checklist

Before deploying to production:

- [ ] All images are optimized (use WebP format)
- [ ] No console errors or warnings
- [ ] Lighthouse score > 90 on all metrics
- [ ] All animations run at 60fps
- [ ] Mobile responsive (test on real device if possible)
- [ ] Forms submit successfully
- [ ] All links work correctly
- [ ] SEO meta tags are set
- [ ] Favicon is added
- [ ] Error boundaries are in place

---

## Next Steps

Once local testing is complete:

1. **Push to GitHub** (see README.md)
2. **Deploy to Vercel** (see README.md)
3. **Configure custom domain** (boynton.company)
4. **Set up monitoring** (Vercel Analytics)
5. **Configure production Supabase** (separate project recommended)

---

## Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Review Supabase docs: [supabase.com/docs](https://supabase.com/docs)
- Check Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Framer Motion docs: [framer.com/motion](https://www.framer.com/motion/)

---

**Ready to deploy?** Follow the deployment guide in the main README.

*— Boynton Holdings Engineering Team*





