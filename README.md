# عدسة - عالم التصوير

React + Vite + Tailwind CSS v4 + React Router. الموقع RTL بالعربية.

## التشغيل
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # نسخة الإنتاج في dist/
```

## الهيكل
```
src/
  pages/          الصفحات: Home, Blog, Post, About
  components/     Navbar, Footer, Newsletter, Button, Tag, SectionHeader, Author, PostCard, PostRow
    home/         أقسام الرئيسية: Hero, FeaturedPosts, Categories, LatestPosts
  data/           posts.js (المقالات), categories.js, site.js
  utils.js        formatDate
  index.css       ألوان الموقع (@theme) وكلاسات صغيرة
public/images/    posts/ (صور المقالات) و authors/ (صور الكتّاب)
```

## الصفحات
`/` الرئيسية — `/blog` المدونة — `/blog/:slug` المقال — `/about` من نحن

## Tailwind
- كل الستايل بكلاسات جوه الـ JSX (مفيش ملفات CSS لكل component).
- ألوان الموقع معرّفة في `src/index.css` جوه `@theme`، فتقدر تكتب `bg-brand` و`text-muted` و`border-line`.
- لو غيّرت لون البراند، غيّره في مكان واحد بس (`--color-brand`).

## ربط الباك إند
البيانات حالياً في `src/data/posts.js` بنفس شكل الـ JSON بتاع الباك.
استبدل المصفوفة بـ `fetch` جوه `useEffect` (مع `useState` للتحميل والخطأ) في صفحات `Home` و`Blog` و`Post` و`About`.
- حقل `content` موجود لمقال واحد فقط حالياً.
- الصور دلوقتي ملفات محلية؛ لما تيجي من الـ API استخدم `post.image` و`author.avatar` زي ما هم.
- مقال Lightroom صورته مؤقتة.

## النشر على Vercel
`vercel.json` موجود عشان الروابط المباشرة (`/blog/slug`) تشتغل.
