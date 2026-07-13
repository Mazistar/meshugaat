# משוגעת — Editorial Website

אתר editorial בעברית (RTL), בנוי על Next.js 15 (App Router), TypeScript ו-Tailwind CSS v4. כל התוכן באתר הוא placeholder.

## הפעלה מקומית

```bash
npm install
npm run dev
```

האתר יעלה על http://localhost:3000

## מבנה הפרויקט

```
src/
├── app/                  # App Router — עמוד לכל route
│   ├── layout.tsx        # RTL, פונטים, Header/Footer, metadata גלובלי
│   ├── page.tsx          # בית
│   ├── my-story/         # הסיפור שלי
│   ├── book/             # הספר
│   ├── meditations/      # מדיטציות
│   ├── essays/           # מאמרים
│   ├── meet/             # מפגש
│   ├── contact/          # צרו קשר
│   ├── sitemap.ts        # sitemap.xml
│   └── robots.ts         # robots.txt
├── components/
│   ├── typography/       # מערכת טיפוגרפיה — Display, Title, Subtitle, Eyebrow, Lead, Body, Quote, Caption
│   ├── layout/           # Container, Section, Header, Footer
│   └── ui/               # TextLink, Divider
├── lib/
│   ├── content/          # שכבת התוכן — הנקודה היחידה להחלפה ב-CMS
│   ├── site.ts           # קונפיגורציית אתר וניווט
│   ├── seo.ts            # בניית metadata לכל עמוד
│   └── utils.ts
└── styles/
    └── globals.css       # מערכת העיצוב — כל הטוקנים (צבע, טיפוגרפיה, ריווח)
```

## מערכת העיצוב

כל הערכים חיים כ-design tokens ב-`src/styles/globals.css`:

- **צבעים** — שמות סמנטיים בלבד (`paper`, `ink`, `ink-soft`, `line`, `accent`). קומפוננטות לעולם לא משתמשות בערכי hex.
- **טיפוגרפיה** — Frank Ruhl Libre (serif) ו-Heebo (sans) דרך `next/font`, עם סקאלה טיפוגרפית fluid.
- **ריווח** — whitespace הוא אלמנט העיצוב המרכזי; סקאלת `--spacing-section` שולטת בקצב האנכי.

### Dark mode

התשתית קיימת: הטוקנים מוגדרים גם ל-`[data-theme="dark"]` ו-Tailwind מחובר דרך `@custom-variant`. האתר נעול כרגע על light — כדי להפעיל, שנו את `data-theme` ב-`src/app/layout.tsx`.

## חיבור CMS עתידי

כל העמודים צורכים תוכן דרך `src/lib/content/index.ts` בלבד (פונקציות async). כדי לחבר CMS:

1. החליפו את גוף הפונקציות `getPage` / `getEssays` / `getMeditations` בקריאות ל-API של ה-CMS.
2. מחקו את `placeholder-data.ts`.
3. הטיפוסים ב-`types.ts` הם חוזה הסכמה — עדכנו אותם מול סכמת ה-CMS.

משתני סביבה מוכנים ב-`.env.example`.

## SEO

- Metadata לכל עמוד דרך `buildMetadata` (‏`src/lib/seo.ts`) — canonical, Open Graph, Twitter.
- `sitemap.xml` ו-`robots.txt` נוצרים אוטומטית.
- הגדירו `NEXT_PUBLIC_SITE_URL` בפרודקשן.

## פריסה ל-Vercel

1. דחפו את הריפו ל-GitHub.
2. ב-Vercel: New Project → Import — הזיהוי אוטומטי (Next.js).
3. הוסיפו את משתנה הסביבה `NEXT_PUBLIC_SITE_URL` עם הדומיין הסופי.
