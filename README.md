<div align="center">

<img src="cinema/assets/movio-icon.svg" width="64" alt="MOVIO logo">

# MOVIO

### Food & drink pre-ordering for muvi Cinemas

**Book the seat, add the popcorn, pay once, pick it up ready.**

[![Presentation](https://img.shields.io/badge/▶_Presentation-live-f5b301?style=for-the-badge)](https://faisalalanazi-1.github.io/movio-cinema/pitch/)
[![Prototype](https://img.shields.io/badge/🎬_Cinema_prototype-live-111111?style=for-the-badge)](https://faisalalanazi-1.github.io/movio-cinema/cinema/)
[![Report PDF](https://img.shields.io/badge/📄_Report-PDF-c0392b?style=for-the-badge)](report/muvi_Food_PreOrdering_Report.pdf)

Business Communication (IS 1290) · Al Imam Mohammad Ibn Saud Islamic University · First Semester 2026

</div>

---

## 📌 Contents

- [Links](#-links)
- [The problem](#-the-problem)
- [The solution](#-the-solution)
- [The prototype](#-the-prototype-movio)
- [The presentation](#-the-presentation)
- [Report](#-report)
- [Repository structure](#️-repository-structure)
- [Run locally](#-run-locally)
- [Team](#-team)
- [Notes](#️-notes)

---

## 🔗 Links

| What | Link |
|---|---|
| 🎤 **Presentation website** | https://faisalalanazi-1.github.io/movio-cinema/pitch/ |
| 🎬 **Cinema prototype** | https://faisalalanazi-1.github.io/movio-cinema/cinema/ |
| 📄 **Final report (PDF)** | [report/muvi_Food_PreOrdering_Report.pdf](report/muvi_Food_PreOrdering_Report.pdf) |
| 📝 **Final report (Word)** | [report/muvi_Food_PreOrdering_Report.docx](report/muvi_Food_PreOrdering_Report.docx) |
| 📊 **Slides (PowerPoint)** | [presentation/MOVIO_Presentation.pptx](presentation/MOVIO_Presentation.pptx) · [PDF](presentation/MOVIO_Presentation.pdf) |

---

## ❓ The problem

muvi Cinemas lets customers choose films, showtimes and seats online, but food and drinks are still bought at the cinema. In the booking flow we tested there was no way to pre-order snacks, and the app's description does not mention food ordering. One published App Store review reports waiting **more than 40 minutes** for a snack order and missing part of the film.

> **The gap:** the digital journey stops exactly where time is shortest, in the minutes before the film.

## 💡 The solution

Add an **optional Food & Drinks step** inside the ticket booking:

```
Movie → Cinema & showtime → Seats → Food & Drinks (optional) → Review & pay once → Ticket + pickup code
```

| Who | What changes |
|---|---|
| 🍿 **Customer** | Chooses snacks while booking, pays once, and collects a ready order with a pickup code |
| 👩‍🍳 **Staff** *(proposed)* | Sees paid orders tied to showtimes, and marks them Preparing → Ready → Collected |
| 📊 **Management** *(proposed)* | Uses order data to plan stock and pickup-counter staff for peak times |

We recommend a **measured pilot** at a few busy branches before a full rollout.

---

## 🎬 The prototype: MOVIO

<p align="center">
  <img src="pitch/img/fig-home.jpg" width="49%" alt="Home page">
  <img src="pitch/img/fig-food.jpg" width="49%" alt="Food & Drinks step">
  <img src="pitch/img/fig-ticket.jpg" width="49%" alt="Ticket and pickup code">
  <img src="pitch/img/my-bookings-desktop-en.jpg" width="49%" alt="My bookings">
</p>

**Features**

- 🌐 **Arabic (RTL) and English (LTR)** on every screen, with **dark and light** themes. The booking is kept when you switch either one.
- 🎞️ **12 real films** with a featured-film carousel and Now Showing / Coming Soon rows.
- 💺 **Seat map** with reserved seats, back/edit navigation and live totals.
- 🍔 **31 menu items in 7 categories** with options (size, flavour, drink, dip). Items, photos and prices come from muvi's public delivery menu, plus 5 hot-food items benchmarked from VOX Cinemas.
- 🎟️ **Digital ticket QR** plus a **separate food pickup QR** with order status (Preparing → Ready).
- 🧾 **My bookings**: booking history with tickets and pickup codes.
- 🛒 **Food-first ordering**: order snacks first, then pick a film, and the cart carries over.

**What is simulated:** payment (no money is charged), showtimes, seat availability, kitchen status, and booking history, which is stored on the device only. Staff and management dashboards are proposed and were not built.

---

## 🎤 The presentation

A scrolling presentation website in the format of a professional pitch, with the live prototype embedded.

| Key | Action |
|---|---|
| `→` `Space` `Page Down` | Next point. Each point appears on its own, then the next section |
| `←` `Page Up` | Previous point |
| ☀ / ☾ | Light / dark mode |

**Sections:** Problem → Evidence → Gap → Solution → **Live demo** → Benefits → Risks → Recommendations → Q&A

**Live demo:** a scripted **14-step journey** runs inside the real site. Each `→` press is one step:

1. Arrive on MOVIO
2. Choose the nearest cinema
3. Pick a film
4. Date & showtime
5. Choose seats
6. Food & Drinks page
7. Open a combo
8. Add to cart
9. Add popcorn
10. Review: one checkout
11. Same booking in Arabic
12. Pay (simulated)
13. Ticket + pickup code (Ready)
14. My bookings

Includes a Desktop / Phone preview and a *Restart journey* button.

---

## 📄 Report

The full business report follows the course template and the brief's format:

- **Format:** Times New Roman 12 pt; headings at 16 / 14 / 12 pt; justified text; 1.5 line spacing.
- **References:** at least 4,000 words and 10 sources in IEEE style.
- **Front matter and appendix:** executive summary, table of contents and list of illustrations (4 figures, 4 tables).

| File | Format |
|---|---|
| [`muvi_Food_PreOrdering_Report.pdf`](report/muvi_Food_PreOrdering_Report.pdf) | Submission-ready PDF |
| [`muvi_Food_PreOrdering_Report.docx`](report/muvi_Food_PreOrdering_Report.docx) | Editable Word file |

---

## 🗂️ Repository structure

```
movio-cinema/
├── index.html            # landing page linking both sites
├── cinema/               # MOVIO prototype (static HTML/CSS/JS, no build step)
│   ├── index.html
│   ├── app.js            # booking journey, cart, tickets, history
│   ├── catalog.js        # films
│   ├── menu.js           # food & drinks (sources noted in the file)
│   ├── *.css             # base, cinematic layer, cart bar, bookings
│   ├── DESIGN.md         # design decisions, fonts and licences
│   └── assets/           # optimised WebP images, fonts (OFL), icons, QR library
├── pitch/                # presentation website
│   ├── index.html
│   ├── app.js            # presenter mode + scripted live demo
│   ├── style.css · theme.css
│   └── img/
├── presentation/         # PowerPoint version of the presentation (.pptx + .pdf)
└── report/               # final report (.docx + .pdf)
```

## 💻 Run locally

No installation is needed; the project is plain static files.

```bash
python -m http.server 8080
```

Then open <http://localhost:8080/pitch/> (presentation) or <http://localhost:8080/cinema/> (prototype).

---

## 👥 Team

| Name |
|---|
| Faisal Alanazi |
| Faris Aljandal |
| Abdullah Alaseri |
| Abdullah Khalid Binmeshal |
| Mohammed Khaled Al-Kaltham |

**Instructor:** Prof. Saleh Alzahrani · **Course:** IS 1290 Business Communication

---

## ⚠️ Notes

- MOVIO is an **original university prototype** and is **not affiliated with muvi Cinemas**.
- Food items and photos come from muvi's public delivery menu listing. Five hot-food items are benchmarked from VOX Cinemas KSA. Film artwork belongs to its respective studios and is used for educational purposes.
- Fonts: [Tajawal](https://fonts.google.com/specimen/Tajawal) and [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), both SIL Open Font License. QR codes are generated with [`qrcode`](https://github.com/soldair/node-qrcode) (MIT).
