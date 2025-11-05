# Quick Start Guide - Boynton Company

Get up and running in 5 minutes.

---

## Prerequisites

- Node.js 18+ installed
- Supabase account (free tier)
- Text editor (VS Code recommended)

---

## 5-Minute Setup

### 1. Install Dependencies (1 min)

```bash
npm install
```

### 2. Configure Supabase (2 min)

**Create Supabase Project:**
1. Go to [supabase.com](https://supabase.com) → New Project
2. Copy your **Project URL** and **anon key**

**Set Environment Variables:**
```bash
# Copy example file
cp .env.local.example .env.local

# Edit and add your credentials
# NEXT_PUBLIC_SUPABASE_URL=your-url-here
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key-here
```

**Create Database Table:**

Go to Supabase SQL Editor and run:

```sql
create table access_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  affiliation text not null,
  reason text not null,
  status text default 'pending',
  created_at timestamp with time zone default now() not null
);

alter table access_requests enable row level security;

create policy "Allow public inserts" on access_requests
  for insert with check (true);
```

### 3. Start Development Server (30 sec)

```bash
npm run dev
```

### 4. Open Browser (30 sec)

Visit: [http://localhost:3000](http://localhost:3000)

### 5. Test (1 min)

- Scroll through all sections
- Fill out access form and submit
- Check Supabase dashboard for your submission

---

## What's Included

✅ **Landing Sequence** - Animated hero with particle field  
✅ **Mission Section** - 3 subsidiaries with hover effects  
✅ **Ecosystem Viz** - Orbital network animation  
✅ **Statement Section** - Cinematic typography with wireframe background  
✅ **Access Form** - Terminal-styled contact form with Supabase  
✅ **Command Bar** - Top-right menu with system status  

---

## Project Structure

```
boynton-company/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Utilities & Supabase client
└── public/               # Static assets
```

---

## Key Commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Run production build locally
npm run lint     # Check for errors
```

---

## Next Steps

1. **Customize Content:**
   - Edit component text and descriptions
   - Update subsidiary information
   - Add your own branding

2. **Deploy to Production:**
   - See [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Recommended: Vercel (automatic)

3. **Learn More:**
   - [README.md](./README.md) - Full documentation
   - [SETUP.md](./SETUP.md) - Detailed setup guide
   - [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guidelines

---

## Troubleshooting

**Problem:** Form doesn't work  
**Solution:** Check `.env.local` has correct Supabase credentials

**Problem:** Styles not loading  
**Solution:** Delete `.next` folder and restart dev server

**Problem:** Build fails  
**Solution:** Run `npm install` again, check for errors

---

## Support

Need help? Check the comprehensive guides:
- [SETUP.md](./SETUP.md) for detailed setup
- [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help

---

**Ready to build!** 🚀

*— Boynton Holdings Engineering Team*





