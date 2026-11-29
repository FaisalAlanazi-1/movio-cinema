# MOVIO — Food & Drink Pre-Ordering for muvi Cinemas

University project for **Business Communication (IS 1290)**, Al Imam Mohammad Ibn Saud Islamic University, First Semester 2026.

## Links

| | Link |
|---|---|
| 🎬 **Cinema website (prototype)** | https://faisalalanazi-1.github.io/movio-cinema/cinema/ |
| 🎤 **Presentation website** | https://faisalalanazi-1.github.io/movio-cinema/pitch/ |

## What it is

- **cinema/** is MOVIO, a bilingual (Arabic RTL / English LTR) cinema booking prototype with optional food & drinks pre-ordering. The journey is Movie → Showtime → Seats → Food & Drinks → Review & pay → Ticket + pickup code, followed by *My bookings*. Payment, showtimes and order status are simulated.
- **pitch/** is the scrolling presentation website for the class presentation, with the live prototype embedded so the team can walk through it.

## Presenting

- **→ / Page Down / Space**: next point. Each point appears on its own; at the end of a section it moves to the next one.
- **← / Page Up**: back one point.
- **Live demo section**: each → runs one step of a scripted 12-step journey inside the real site: arrive, choose a cinema, pick a film, choose date and time, choose seats, open the Food & Drinks page, open a combo, add it to the cart, add popcorn, review, switch to Arabic, pay, show the ticket and pickup code, then My bookings. Click any step in the list to jump to it, or use **Restart journey**.

## Run locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080/pitch/ or http://localhost:8080/cinema/.

---

MOVIO is an original university prototype and is not affiliated with muvi Cinemas. Food items and photos come from muvi's public delivery menu listing; film artwork belongs to its respective studios.
