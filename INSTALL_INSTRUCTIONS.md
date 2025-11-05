# 📦 Installation Instructions

## Before You Begin

You now have a complete Boynton Holdings Command Network Interface project. All code is written and ready to test locally.

---

## ⚠️ Important: Dependencies Not Yet Installed

The project structure is complete, but **npm packages are not installed yet**. You must install them before running.

---

## 🚀 Installation Steps

### Step 1: Install Node Modules

Open your terminal in the project directory and run:

```bash
npm install
```

This will install:
- Next.js 14.2
- React 18.3
- TypeScript 5.3
- TailwindCSS 3.4
- Framer Motion 11.0
- Supabase client 2.39
- Lucide React 0.344
- All development dependencies

**Expected time:** 2-3 minutes depending on your internet connection.

---

### Step 2: Configure Supabase

#### 2.1 Create Supabase Project

1. Go to https://supabase.com
2. Sign up (free) or log in
3. Click "New Project"
4. Fill in:
   - **Project Name:** boynton-company
   - **Database Password:** (create a strong password and save it)
   - **Region:** Choose closest to you
   - **Plan:** Free tier is fine for testing

#### 2.2 Create Database Table

Once your project is ready:

1. Go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Paste this SQL and click **Run**:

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

-- Allow public inserts (form submissions)
create policy "Allow public inserts" on access_requests
  for insert with check (true);

-- Only authenticated users can read (admin only)
create policy "Allow authenticated reads" on access_requests
  for select using (auth.role() = 'authenticated');

-- Create indexes for performance
create index access_requests_created_at_idx on access_requests(created_at desc);
create index access_requests_status_idx on access_requests(status);
```

#### 2.3 Get Your API Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** section
3. You'll see two values you need:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string under "Project API keys")

#### 2.4 Create Environment File

1. In the project root, create a file called `.env.local`
2. Add these lines (replace with YOUR actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here-very-long-string
```

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmno.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ubyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjk...
```

**Important:** Don't commit `.env.local` to git! It's already in `.gitignore`.

---

### Step 3: Run Development Server

```bash
npm run dev
```

You should see:

```
   ▲ Next.js 14.2.0
   - Local:        http://localhost:3000
   - Ready in 2.5s
```

---

### Step 4: Open in Browser

Visit: http://localhost:3000

You should see the Boynton Holdings Command Network Interface with:
- Animated landing sequence
- Interactive mission section
- Orbital ecosystem visualization
- Statement section with wireframe background
- Terminal-styled access form

---

## ✅ Testing Checklist

Make sure everything works:

- [ ] Landing animation plays smoothly
- [ ] Navigation menu opens and closes
- [ ] System status shows in command bar
- [ ] Subsidiary cards show descriptions on hover
- [ ] Orbital nodes rotate and are clickable
- [ ] Statement section has animated background
- [ ] Access form can be filled out
- [ ] Submitting form shows success message
- [ ] Check Supabase dashboard to verify form submission appeared

---

## 🐛 Troubleshooting

### "Cannot find module" errors
**Solution:** Make sure you ran `npm install` successfully. Check for any errors in the terminal.

### "Module not found: Can't resolve 'lucide-react'"
**Solution:** Dependencies didn't install. Run:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Form submission shows error
**Solution:** 
1. Check `.env.local` file exists and has correct credentials
2. Verify Supabase table was created successfully
3. Check browser console (F12) for specific error messages

### Styles not loading
**Solution:** 
1. Stop the dev server (Ctrl+C)
2. Delete `.next` folder
3. Run `npm run dev` again

### Port 3000 already in use
**Solution:** Either:
- Stop other process using port 3000
- Run on different port: `npm run dev -- -p 3001`

---

## 📁 What Got Created

Here's what you have in your project:

```
boynton-company/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with fonts
│   ├── page.tsx                 # Main page
│   ├── globals.css              # Global styles
│   └── favicon.ico              # Site icon
│
├── components/                   # React components
│   ├── LandingSequence.tsx      # Hero animation
│   ├── MissionSection.tsx       # Subsidiaries overview
│   ├── EcosystemVisualization.tsx  # Orbital network
│   ├── StatementSection.tsx     # Cinematic statement
│   ├── AccessForm.tsx           # Contact form
│   ├── CommandBar.tsx           # Navigation menu
│   └── Footer.tsx               # Command-line footer
│
├── lib/                         # Utilities
│   └── supabaseClient.ts        # Supabase config
│
├── public/                      # Static files
│   ├── robots.txt               # SEO
│   ├── sitemap.xml              # SEO
│   └── manifest.json            # PWA
│
├── .vscode/                     # VS Code settings
│   ├── settings.json
│   └── extensions.json
│
├── Configuration Files
│   ├── package.json             # Dependencies
│   ├── tsconfig.json            # TypeScript
│   ├── tailwind.config.js       # Styling
│   ├── next.config.js           # Next.js
│   ├── postcss.config.js        # PostCSS
│   ├── vercel.json              # Deployment
│   ├── .gitignore               # Git
│   ├── .npmrc                   # NPM
│   └── .eslintrc.json           # Linting
│
└── Documentation Files
    ├── START_HERE.md            ⭐ Read this first!
    ├── QUICKSTART.md            # 5-minute setup
    ├── SETUP.md                 # Detailed setup
    ├── DEPLOYMENT.md            # Production deploy
    ├── README.md                # Main docs
    ├── CONTRIBUTING.md          # Dev guidelines
    ├── PROJECT_SUMMARY.md       # Technical specs
    ├── CHANGELOG.md             # Version history
    └── INSTALL_INSTRUCTIONS.md  # This file
```

---

## 🎯 Next Steps

Once installation is complete and you've tested locally:

### For Local Development
→ Read [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines

### For Customization
→ Edit component files to change text, colors, or behavior

### For Deployment
→ Read [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment

---

## 💡 Quick Tips

1. **Keep dev server running** - It auto-reloads when you make changes
2. **Check browser console** - Press F12 to see any errors
3. **Use VS Code** - Open project folder in VS Code for best experience
4. **Git commit often** - Track your changes with version control

---

## 📞 Need Help?

- **Setup issues:** See [SETUP.md](./SETUP.md)
- **Deployment questions:** See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Technical details:** See [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- **Quick reference:** See [START_HERE.md](./START_HERE.md)

---

## ✨ You're Almost There!

Just run these commands:

```bash
# 1. Install dependencies
npm install

# 2. Set up .env.local with Supabase credentials
# (follow Step 2 above)

# 3. Start dev server
npm run dev

# 4. Open browser to http://localhost:3000
```

---

**Let's build something amazing!** 🚀

*— Boynton Holdings Engineering Team*





