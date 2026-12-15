# Ashishya Barik – portfolio (Next.js)

Converted from the WordPress theme `ashishyabarik` (v1.3.0). Same markup, same Tailwind classes, same CSS –
only the platform changed.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Contact form

Contact Form 7 was replaced by `src/components/ContactForm.tsx` + `src/app/api/contact/route.ts`.
Copy `.env.example` to `.env.local` and fill in your SMTP details (Gmail app password, Brevo, Zoho, ...).
On Vercel, add the same variables under Project Settings -> Environment Variables.

## Where things are

| WordPress theme                          | Next.js                                             |
| ---------------------------------------- | --------------------------------------------------- |
| `header.php` (mobile bar, menu, sidebar) | `src/components/SiteHeader.tsx`                     |
| `front-page.php` (nav rail)              | `src/components/NavRail.tsx`, `src/app/page.tsx`    |
| `template_parts/home-*.php`              | `src/components/sections/*.tsx`                     |
| `footer.php` (bg lines)                  | `src/app/page.tsx`                                  |
| `<head>` / title / fonts / CSS           | `src/app/layout.tsx`                                |
| `js/script.js`, `cd-headline`, `circle-progress`, `counterup`, `scrollIt` | small React components in `src/components/` |
| `css/`, `fonts/`, `images/`              | `public/css`, `public/fonts`, `public/images`       |

## Editing content

Text, links and skills live directly in the section files (`sections/About.tsx`, `Career.tsx`, ...), exactly
like they were in the PHP files. The rotating job titles are the `words` prop in `SiteHeader.tsx`.

## Good to know

- `public/css/style.min.css` is the theme's pre-compiled Tailwind CSS. Existing classes work as before; **new**
  Tailwind classes you invent won't exist until you set up Tailwind's build (ask and I'll add it).
- Blog templates (`page-blog.php`, `single-post.php`, `home-blogs.php`) were not converted: they read posts from the
  WordPress database and the blog block was already commented out on the home page.
