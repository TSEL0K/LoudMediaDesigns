# Customization Guide

## How to Customize Loud Media & Designs Website

This guide walks you through customizing the website for your own agency.

## 1. Brand & Content Updates

### Update Company Information

Edit `app/page.tsx`:

```typescript
// Update the services array
const services = [
  {
    no: "01",
    title: "Your Service Title",  // Change this
    text: "Your service description...",  // Change this
    items: ["Item 1", "Item 2", "Item 3"],  // Change these
  },
  // ... more services
];

// Update the projects array
const projects = [
  {
    title: "Your Project Name",  // Change this
    category: "Your Category",  // Change this
    text: "Project description...",  // Change this
    tag: "01",
    results: "Your measurable result",  // Change this
  },
  // ... more projects
];
```

### Update Navigation Links

In `app/page.tsx`, find the header section:

```typescript
<nav className="nav-links">
  <a href="#about">About</a>
  <a href="#services">Services</a>
  <a href="#portfolio">Portfolio</a>
</nav>
```

Change the text and ensure `href` values match section IDs.

### Update Contact Information

In the contact section:

```typescript
<a href="mailto:hello@loudmedia.design">Email</a>
<a href="https://instagram.com/yourprofile" target="_blank">Instagram</a>
<a href="https://facebook.com/yourprofile" target="_blank">Facebook</a>
```

### Update Metadata

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Agency | Creative Services",  // Change this
  description: "Your agency description here.",  // Change this
};
```

## 2. Design Customization

### Change Colors

Edit `app/landing.css` - Update the CSS variables at the top:

```css
:root {
  --bg: #070707;              /* Page background */
  --surface: #101010;         /* Card backgrounds */
  --surface-2: #171717;       /* Tag backgrounds */
  --ink: #f5efe7;             /* Main text */
  --muted: #a09a92;           /* Secondary text */
  --line: #2b2926;            /* Borders */
  --accent: #ff5b26;          /* Primary action color - CHANGE THIS! */
  --accent-deep: #d84a1f;     /* Hover state for accent */
}
```

**Recommended Accent Colors:**
- Professional Blue: `#0066ff` / `#0052cc`
- Premium Purple: `#9d4edd` / `#7209b7`
- Luxury Gold: `#ffd700` / `#ffb700`
- Modern Green: `#00d9ff` / `#00b4d8`
- Tech Cyan: `#00d4ff` / `#0099cc`

### Change Fonts

Edit `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONTS_HERE&display=swap');
```

Then update `app/landing.css`:

```css
body {
  font-family: YOUR_FONT_NAME, Arial, sans-serif;
}

.hero h1 em {
  font-family: "YOUR_ACCENT_FONT", serif;
}
```

**Alternative Font Combinations:**
- Modern: Inter + Playfair Display
- Tech: Source Sans Pro + Crimson Text
- Bold: Poppins + Lora
- Premium: Sora + Merriweather

### Update Logo

1. Replace `/public/loud-media-logo-site.png` with your logo
2. Replace `/public/loud-media-logo.png` with your logo
3. The images are referenced in `app/page.tsx`

### Adjust Spacing

In `app/landing.css`, modify padding values:

```css
.hero {
  padding: 3.6rem 0 3.2rem;  /* Change these values */
}

.section {
  padding: 3.4rem 0;  /* Change this */
}

.container {
  width: min(1160px, calc(100% - 2rem));  /* Change max-width */
}
```

## 3. Add New Sections

### Add a New Service

In `app/page.tsx`, add to the services array:

```typescript
const services = [
  // ... existing services
  {
    no: "07",
    title: "Your New Service",
    text: "Description of your service...",
    items: ["Item 1", "Item 2", "Item 3", "Item 4"],
  },
];
```

Then update the grid to support more columns:

In `app/landing.css`:

```css
.service-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));  /* Change 3 to 4, 5, etc. */
  gap: 1.2rem;
}
```

### Add a New Project

In `app/page.tsx`, add to the projects array:

```typescript
const projects = [
  // ... existing projects
  {
    title: "New Project Name",
    category: "Category",
    text: "Full project description...",
    tag: "05",
    results: "Measurable result like +150% growth",
  },
];
```

### Add Testimonials Section

Create a new section in `app/page.tsx`:

```typescript
const testimonials = [
  {
    text: "Loud Media & Designs transformed our online presence.",
    author: "John Smith",
    company: "Smith & Co",
  },
];

// In the JSX, add:
<section className="section testimonials" id="testimonials">
  <div className="section-heading">
    <h2>What Our Clients Say</h2>
  </div>
  <motion.div className="testimonial-grid">
    {testimonials.map((t) => (
      <div key={t.author} className="testimonial-card">
        <p>"{t.text}"</p>
        <strong>{t.author}</strong>
        <span>{t.company}</span>
      </div>
    ))}
  </motion.div>
</section>
```

Add CSS in `app/landing.css`:

```css
.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
}

.testimonial-card {
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: 1.2rem;
  background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,91,38,0.04));
}

.testimonial-card p {
  margin: 0 0 1rem;
  color: var(--ink);
  font-style: italic;
}

.testimonial-card strong {
  display: block;
  margin-top: 1rem;
  color: var(--accent);
}
```

## 4. Modify Animations

### Adjust Stagger Timing

In `app/page.tsx`:

```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,  /* Reduce for faster, increase for slower */
      delayChildren: 0.2,
    },
  },
};
```

### Change Animation Easing

```typescript
transition={{ duration: 0.8, ease: "easeOut" }}

// Available eases: "linear", "easeIn", "easeOut", "easeInOut", "circIn", "circOut", "circInOut"
// Or use custom: ease: [0.23, 1, 0.320, 1]
```

### Disable Animations

In Framer Motion components, remove animation props:

```typescript
// Before:
<motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>

// After (removes animations):
<h1 style={{ opacity: 1, transform: 'none' }}>
```

## 5. SEO Optimization

### Update Meta Tags

In `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Agency Name | Services Description",
  description: "Your agency description for search results (160 chars max)",
};
```

### Add Meta Open Graph Tags

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Agency",
  description: "Description",
  openGraph: {
    title: "Your Agency",
    description: "Description",
    url: "https://yourdomain.com",
    images: [
      {
        url: "https://yourdomain.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};
```

### Update Service/Project Keywords

Ensure your service titles and descriptions include relevant keywords for SEO:

```typescript
// Good for SEO:
title: "Social Media Marketing Services for E-commerce",

// Less optimized:
title: "Social Media Management"
```

## 6. Performance Optimization

### Optimize Images

- Use WebP format for images
- Compress images before uploading
- Use appropriate dimensions

### Code Splitting

For large projects, consider splitting page.tsx:

```typescript
// Create components directory
// app/components/Hero.tsx
// app/components/Services.tsx
// Import in page.tsx
```

### Analytics

Add Google Analytics to `app/layout.tsx`:

```typescript
{process.env.NEXT_PUBLIC_GA_ID && (
  <>
    <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
    <script dangerouslySetInnerHTML={{/* GA code */}} />
  </>
)}
```

## 7. Deploy

### Build for Production

```bash
npm run build
```

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Deploy with one click

### Deploy to Other Platforms

- **Netlify**: `npm run build` → deploy `out` folder
- **AWS**: Use AWS Amplify
- **Docker**: Create Dockerfile for containerization

### Custom Domain

Update your domain settings in hosting provider's DNS settings.

## 8. Maintenance

### Update Content Regularly

- Refresh case studies quarterly
- Update service offerings as needed
- Keep testimonials current

### Monitor Performance

- Use Google PageSpeed Insights
- Check Core Web Vitals
- Monitor bounce rate and conversion metrics

### Security Updates

- Keep Next.js and dependencies updated
- Run `npm audit` regularly
- Use HTTPS (required for forms)

## 9. Advanced Customization

### Add Form Backend

Connect form to your email/CRM:

```typescript
const submit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  
  // Send to your backend
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(Object.fromEntries(formData)),
  });
  
  if (response.ok) {
    setSent(true);
  }
};
```

### Add Dark/Light Mode

Add theme toggle in layout and use `next-themes` package:

```bash
npm install next-themes
```

### Add Internationalization

Use `next-intl` for multi-language support:

```bash
npm install next-intl
```

## 10. Common Issues & Solutions

### Images Not Loading
- Check file paths are relative to `/public`
- Ensure image formats are supported

### Animations Not Smooth
- Check if Framer Motion is installed
- Verify animation props are correct
- Consider reducing animation duration

### Form Not Submitting
- Check browser console for errors
- Verify form fields have `name` attributes
- Set up backend endpoint for form submission

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild project (`npm run build`)
- Check CSS specificity conflicts

## Support & Resources

- Next.js Docs: https://nextjs.org/docs
- Framer Motion: https://www.framer.com/motion/
- Tailwind CSS: https://tailwindcss.com/
- TypeScript: https://www.typescriptlang.org/docs/

---

**Need Help?** Refer to DESIGN_SYSTEM.md for detailed component documentation.
