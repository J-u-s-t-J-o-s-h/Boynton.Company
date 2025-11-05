# Boynton Holdings Command Network Interface

> **Precision. Power. Purpose.**  
> The flagship website for Boynton Holdings — the central command node of an elite technology and engineering ecosystem.

![Version](https://img.shields.io/badge/version-1.0.0-olive)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

---

## 🎯 Project Overview

This is not a generic corporate site — it's the digital command center for **Boynton Holdings** and its subsidiary network:

- **Boynton Dynamics** — Advanced Technology R&D
- **AeroScout Services** — Aerial Intelligence Operations  
- **RegsGPT** — AI-Powered Compliance Intelligence

The site features:
- Cinematic animations and transitions
- Military-industrial design aesthetic
- Real-time orbital ecosystem visualization
- Secure access request system via Supabase
- Dark-mode tactical luxury theme

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **TailwindCSS** | Utility-first styling with custom tactical theme |
| **Framer Motion** | Advanced animations and transitions |
| **Supabase** | Backend database for access requests |
| **Lucide React** | Minimal icon system |

---

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account (free tier works)

### Setup Steps

1. **Clone and install dependencies:**

```bash
cd boynton-company
npm install
```

2. **Configure Supabase:**

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. **Create Supabase table:**

In your Supabase dashboard, run this SQL:

```sql
create table access_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  affiliation text not null,
  reason text not null,
  status text default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table access_requests enable row level security;

-- Allow inserts from anyone (anonymous access)
create policy "Allow public inserts" on access_requests
  for insert with check (true);

-- Only allow authenticated users to read
create policy "Allow authenticated reads" on access_requests
  for select using (auth.role() = 'authenticated');
```

4. **Run development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 🎨 Design Philosophy

**Tactical Luxury** — Military-industrial minimalism meets high-end design.

### Color Palette

- **Tactical Black** (`#0a0a0a`) — Primary background
- **Tactical Charcoal** (`#1a1a1a`) — Secondary surfaces  
- **Tactical Graphite** (`#2a2a2a`) — Component backgrounds
- **Tactical Olive** (`#4a5540`) — Primary accent
- **Tactical Amber** (`#d4a574`) — Secondary accent/highlights
- **Tactical Glow** (`#6b7c5a`) — Interactive elements

### Typography

- **Headlines:** Space Grotesk (bold, cinematic)
- **Body:** Inter (clean, readable)
- **Terminal/Code:** JetBrains Mono (monospace authenticity)

### Animation Principles

- All animations under 400ms for responsiveness
- 60fps performance target
- Subtle parallax and cursor tracking
- Terminal-style scanline effects
- Data-glow reveals on interaction

---

## 📁 Project Structure

```
boynton-company/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main orchestration page
│   └── globals.css         # Global styles & effects
├── components/
│   ├── CommandBar.tsx      # Top-right navigation menu
│   ├── LandingSequence.tsx # Hero section with animation
│   ├── MissionSection.tsx  # Subsidiary overview
│   ├── EcosystemVisualization.tsx  # Orbital network viz
│   ├── StatementSection.tsx        # Cinematic statement
│   ├── AccessForm.tsx      # Contact/access request form
│   └── Footer.tsx          # Command-line footer
├── lib/
│   └── supabaseClient.ts   # Supabase configuration
├── public/
│   └── assets/             # Static assets (logos, textures)
├── tailwind.config.js      # Custom theme configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**

```bash
git init
git add .
git commit -m "Initial commit: Boynton Command Interface"
git remote add origin your-repo-url
git push -u origin main
```

2. **Connect to Vercel:**

- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables (Supabase credentials)
- Deploy!

3. **Configure custom domain:**

- Add `boynton.company` in Vercel dashboard
- Update DNS records as instructed

### Build locally:

```bash
npm run build
npm run start
```

---

## 🧪 Testing Checklist

Before deploying, verify:

- [ ] All animations run at 60fps
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Access form submits successfully to Supabase
- [ ] Command bar navigation scrolls to correct sections
- [ ] All hover states trigger properly
- [ ] Noise overlay and scanline effects are visible but subtle
- [ ] No console errors or warnings
- [ ] SEO metadata is correct

---

## 🔧 Customization

### Updating Subsidiaries

Edit `components/MissionSection.tsx` and `components/EcosystemVisualization.tsx` to add/remove subsidiaries.

### Changing Colors

Modify `tailwind.config.js` color palette to match your brand.

### Adjusting Animations

All animation timings are in individual component files. Look for `transition={{ duration: X }}` to adjust speeds.

---

## 📊 Performance

- **Lighthouse Score Target:** 95+ across all metrics
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.5s
- **Animation Frame Rate:** 60fps maintained

---

## 🔐 Security

- All environment variables properly configured
- Supabase Row Level Security enabled
- IP logging simulated (add real logging if needed)
- HTTPS enforced in production
- No sensitive data exposed client-side

---

## 📝 License

© 2025 Boynton Holdings. All rights reserved.

This code is proprietary and confidential.

---

## 🤝 Support

For technical support or inquiries:

- Use the Access Request form on the site
- Response time: 24-48 hours
- System status: Check footer indicator

---

## 🎯 Next Steps

Potential enhancements:

1. **Live Status Feed** — Real-time subsidiary activity dashboard
2. **Admin Panel** — Manage access requests via authenticated portal
3. **Analytics Integration** — Track visitor interactions
4. **Blog/News Section** — Company updates and announcements
5. **Multi-language Support** — International accessibility
6. **Enhanced 3D Effects** — Three.js integration for ecosystem viz
7. **Dark/Light Mode Toggle** — Optional light theme variant

---

**Built with precision. Deployed with purpose.**

*— Boynton Holdings Engineering Team*





