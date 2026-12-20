# DigiSafe – Cybersecurity Awareness Website

**Project Type:** Static Website  
**Technologies:** HTML, CSS  
**Hosted on:** Vercel

---

## Overview

DigiSafe is a cybersecurity awareness website designed for university students. Its purpose is to educate students on protecting personal information online, understanding cyber threats, and adopting safe digital habits.

This project was created as part of the **CSC125** course and demonstrates practical skills in HTML and CSS.

---

## Features

- **Landing Page:** Introduces cybersecurity concepts with clear hierarchy and an embedded educational video.  
- **Navigation Bar:** Links to Home, About, Services, and Contact pages; includes a logo for branding.  
- **Cybersecurity Tips Section:** Organized grid layout covering passwords, phishing, and unsafe links.  
- **Newsletter Subscription:** Simple subscription form to encourage engagement.  
- **About Page:** Project mission and developer introduction.  
- **Contact Page:** Structured form with name, email, country, and message fields.  
- **Services Page:** Highlights information, advice, tools, and support offerings.  
- **Responsive Design:** Layouts optimized for multiple screen sizes.

---

## Learning Outcomes

- Built a multi-page static website using semantic HTML and centralized CSS.  
- Applied CSS Grid and Flexbox concepts for layout and responsiveness.  
- Implemented forms and embedded media for improved user experience.  
- Deployed the site on a free static hosting platform (**Vercel**).  
- Practiced documenting code and preparing a presentable portfolio project.

---

## Course concepts applied (CSC125 lecture notes)

| Lecture topic | Where it shows up |
|---|---|
| Web architecture, HTTP vs HTTPS (ports 80/443) | "HTTPS" tip card and glossary on the home page |
| HTML5 structural elements, semantic markup, lists, `<dl>` | `header` / `nav` / `main` / `section` / `article` / `footer` on every page; glossary uses a description list |
| Images: optimisation, naming, `alt`, favicon | Logo resized 1080px to 120px, `mist.jpg` 4000px to 1600px (1.1 MB to 47 KB total saved); lowercase file names; `alt` on meaningful images; favicon + manifest |
| CSS: external sheet, selectors, box model, colours, units | `angus.css` with variables, global `box-sizing: border-box`, `rem`/`vw`/`clamp()` sizing |
| CSS Grid/Flexbox, responsive layout | Auto-fit grids, wrapping nav, 16:9 video wrapper, mobile breakpoint |
| `transform` / `transition`, shadows | Card hover effects, button transitions, `prefers-reduced-motion` respected |
| Embedding video (iframe) | YouTube `embed` URL (privacy-enhanced domain) |
| JavaScript | `script.js`: scroll-to-top button, form validation, footer year |

## Structure

```
index.html  about.html  services.html  contact.html
angus.css   script.js   vercel.json
pics/  favicon_io/  Presentation Assets/
```

## Known limitations

- The contact and newsletter forms validate client-side only. There is no backend, so nothing is sent.
- Statistics on the home page are not yet cited to a source.
- Discord community link is a placeholder.

## Author

**Dimitris Zoumpakis**  
BSc Computer Information Systems – European University Cyprus  
