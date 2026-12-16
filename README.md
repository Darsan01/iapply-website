# iApply — Static Study-Abroad Website

**Apply. Anywhere.** — Your world-class education starts with one simple application.

A fully static, animated, multi-page website for **iApply**, built with **Astro** (Node.js),
**Tailwind CSS** and **GSAP**, following the iApply Brand Guidelines V1.0:

- **Colours:** iApply Navy `#002161`, iApply Red `#E80112`, Midnight `#00123A`, Mist `#EEF1F7`
- **Typography:** Poppins (Bold headlines, Medium sub-heads, Regular body)
- **Logo:** official artwork — reversed on navy, full-colour on light (`public/logo-*.png`)
- **Taglines:** "Apply. Anywhere." · "Your future, approved."

Fully responsive: phone, tablet, laptop and large desktop.

## Run it

```bash
npm install
npm run dev      # local development → http://localhost:4321
npm run build    # static output in dist/
npm run preview  # preview the built site
```

## Deploy (free)

Push this folder to GitHub, then connect it to **Cloudflare Pages**, **Netlify** or
**Vercel**. Build command: `npm run build` · Output directory: `dist`.

## Pages (all static, generated from data)

- Home — animated hero, stats, destinations, services, scholarships, values, stories, guides, events, FAQ + form
- 14 destination pages — `/destinations/<country>/`
- Course Finder with live filters — `/course-finder/`
- Scholarships finder + detail pages — `/scholarships/`
- Services + the 6-step journey — `/services/`
- Language Prep (IELTS / PTE / Duolingo / TOEFL / LanguageCert / Password) — `/language-prep/`
- Study Guides + articles — `/guides/`
- Events, fairs & webinars — `/events/`
- Student Essentials — `/student-essentials/`
- About, Branches, News, Careers, Contact, Free Consultation

## Make it yours

| What | Where |
|---|---|
| Phone, email, stats, services, testimonials, branches, values | `src/data/site.ts` |
| Destinations | `src/data/destinations.ts` |
| Scholarships | `src/data/scholarships.ts` |
| Courses | `src/data/courses.ts` |
| Guides | `src/data/guides.ts` |
| Events | `src/data/events.ts` |
| Brand colours & animations | `src/styles/global.css` |
| Logo / banner / favicon | `public/` |
| Form submissions | `src/components/CounsellingForm.astro` — paste your free [Web3Forms](https://web3forms.com) access key |

## Notes

- Contact details, scholarship amounts/deadlines, courses and events are **sample data** —
  replace with verified information before launch.
- Destination photos load from Unsplash (free licence). Swap in your own images anytime
  by editing the `image` fields in `src/data/destinations.ts`.
