import QRCode from "./assets/qrcode.js";
import { movies } from "./catalog.js";
import { products } from "./menu.js";
const app = document.querySelector("#app");
const words = {
  ar: { movies: "الأفلام", cinemas: "السينمات", food: "المأكولات والمشروبات", book: "احجز الآن", browse: "تصفح القائمة", selectCinema: "اختر السينما", featured: "الفيلم المميز", allMovies: "اختر فيلمك", family: "رسوم متحركة", discover: "دراما ومغامرة", pause: "إيقاف الحركة", play: "تشغيل الحركة", previous: "السابق", next: "التالي", menu: "القائمة", close: "إغلاق", light: "المظهر الفاتح", dark: "المظهر الداكن", notice: "نموذج جامعي غير رسمي، غير تابع لـ muvi. العروض والمقاعد والأسعار والطلبات تجريبية.", step: "الخطوة", screening: "العرض", seats: "المقاعد", review: "المراجعة", ticket: "التذكرة", chooseShow: "اختر عرضك", chooseSeats: "اختر مقاعدك", chooseFood: "المأكولات والمشروبات", reviewTitle: "راجع حجزك", date: "التاريخ", time: "وقت العرض", today: "اليوم", tomorrow: "غدًا", min: "دقيقة", tickets: "التذاكر", total: "الإجمالي", foodTotal: "الطعام", continue: "متابعة", back: "رجوع", skip: "تخطي الأكل", pay: "ادفع تجريبيًا", change: "تعديل", changeMovie: "تغيير الفيلم", screen: "الشاشة", available: "متاح", selected: "اختيارك", reserved: "محجوز", seat: "مقعد", selectBranchFirst: "اختر السينما أولًا", selectDateFirst: "اختر التاريخ أولًا", needScreening: "اختر السينما والتاريخ ووقت العرض للمتابعة.", needSeats: "اختر مقعدًا واحدًا على الأقل للمتابعة.", seatLimit: "يمكن اختيار 8 مقاعد كحد أقصى.", clearedSeats: "تغير العرض، لذلك أزلنا المقاعد السابقة. اختر مقاعدك للعرض الجديد.", clearedBranch: "تغيرت السينما، لذلك أزلنا المقاعد والطعام المرتبطين بالفرع السابق.", cart: "سلتك", emptyCart: "سلتك فارغة", add: "إضافة", addCart: "أضف إلى السلة", remove: "حذف", quantity: "الكمية", size: "الحجم", flavor: "النكهة", dip: "الصوص", drinkOption: "المشروب", regular: "عادي", large: "كبير", salt: "ملح", cheese: "جبن", caramel: "كراميل", salsa: "سالسا", bbq: "باربكيو", cola: "كولا", zero: "كولا زيرو", berry: "توت", mango: "مانجو", milk: "بالحليب", darkChocolate: "داكنة", combos: "كومبوهات", popcorn: "فشار", nachos: "ناتشوز", hot: "وجبات ساخنة", drinks: "مشروبات", sides: "إضافات", sweets: "حلويات", from: "من", chooseMovie: "اختر فيلمًا لإكمال الحجز", cartSaved: "حفظنا سلتك. اختر فيلمًا لإكمال الحجز.", resume: "متابعة الحجز", noFood: "بدون طعام", paid: "تم الحجز", bookingNumber: "رقم الحجز", hall: "القاعة", pickup: "استلام الطعام", orderNumber: "رقم الطلب", preparing: "قيد التحضير", ready: "جاهز للاستلام", pickupHint: "استلم من كاونتر الطعام قبل العرض بـ 15 دقيقة.", simulateReady: "محاكاة جاهزية الطلب", simulatePreparing: "إعادة الطلب للتحضير", newBooking: "حجز جديد", ticketQr: "رمز التذكرة", pickupQr: "رمز استلام الطعام", decrease: "تقليل", increase: "زيادة", choose: "اختيار", browseBranch: "تصفح قائمة الفرع", selectedCinema: "السينما المختارة", foodCount: "أصناف", payment: "دفع محاكى • لا يتم خصم أي مبلغ", yourBooking: "حجزك", skipLink: "تجاوز إلى المحتوى", motionOff: "الحركة متوقفة وفق تفضيل تقليل الحركة", browseMovies: "تصفح الأفلام", nowShowing: "يُعرض الآن", comingSoon: "قريبًا", movieStep: "الفيلم", reviewPay: "المراجعة والدفع", foodHeadline: "اطلب أكلك مع التذكرة، واستلمه جاهزًا", foodLead: "أضف الفشار والوجبات والمشروبات أثناء الحجز، وتجاوز طابور الكاونتر قبل العرض.", s1: "اطلب", s1d: "اختر أصنافك من قائمة الفرع بعد اختيار المقاعد، أو تخطَّ الخطوة.", s2: "ادفع", s2d: "ادفع للتذكرة والطعام في خطوة واحدة.", s3: "استلم", s3d: "اعرض رمز الاستلام على كاونتر الطعام قبل العرض بـ 15 دقيقة.", viewMenu: "تصفح القائمة", toSeats: "متابعة إلى المقاعد", toFood: "متابعة إلى الطعام", toReview: "مراجعة الحجز", footerNote: "نموذج جامعي غير رسمي لمقرر التواصل في الأعمال، غير تابع لـ muvi Cinemas. العروض والأسعار والدفع وحالة الطلب محاكاة.", early: "احجز مبكرًا", where: "أين؟", chooseCinema: "اختر السينما القريبة منك", allCinemas: "كل السينمات", cartReady: "طلبك جاهز", cartNext: "اختر فيلمًا وموعدًا لإكمال الحجز، وسنضيف طعامك تلقائيًا", editCart: "تعديل الطلب", pickFilm: "اختر فيلمًا", inProgress: "حجز غير مكتمل", orders: "حجوزاتي", ordersLead: "تذاكرك وطلبات الطعام السابقة على هذا الجهاز.", noOrders: "لا توجد حجوزات بعد", noOrdersHint: "بعد الدفع ستظهر تذاكرك وطلبات الطعام هنا.", upcoming: "القادمة", past: "السابقة", viewTicket: "عرض التذكرة", hideTicket: "إخفاء التذكرة", ticketOnly: "تذكرة فقط", bookedOn: "تاريخ الحجز", clearHistory: "مسح السجل", picked: "تم الاستلام", bookHere: "احجز فيلمًا هنا", pickupCounter: "كاونتر الاستلام" },
  en: { movies: "Movies", cinemas: "Cinemas", food: "Food & Drinks", book: "Book now", browse: "Browse menu", selectCinema: "Choose cinema", featured: "Featured film", allMovies: "Find your film", family: "Animation", discover: "Drama & adventure", pause: "Pause motion", play: "Play motion", previous: "Previous", next: "Next", menu: "Menu", close: "Close", light: "Light theme", dark: "Dark theme", notice: "Unofficial university prototype, unaffiliated with muvi. Showtimes, seats, prices and orders are demo data.", step: "Step", screening: "Showtime", seats: "Seats", review: "Review", ticket: "Ticket", chooseShow: "Choose your showtime", chooseSeats: "Choose your seats", chooseFood: "Food & Drinks", reviewTitle: "Review your booking", date: "Date", time: "Showtime", today: "Today", tomorrow: "Tomorrow", min: "min", tickets: "Tickets", total: "Total", foodTotal: "Food", continue: "Continue", back: "Back", skip: "Skip food", pay: "Pay with demo payment", change: "Edit", changeMovie: "Change film", screen: "SCREEN", available: "Available", selected: "Selected", reserved: "Reserved", seat: "Seat", selectBranchFirst: "Choose a cinema first", selectDateFirst: "Choose a date first", needScreening: "Choose a cinema, date and showtime to continue.", needSeats: "Choose at least one seat to continue.", seatLimit: "You can select up to 8 seats.", clearedSeats: "Your screening changed, so previous seats were cleared. Choose seats for the new screening.", clearedBranch: "Your cinema changed, so seats and food from the previous branch were cleared.", cart: "Your cart", emptyCart: "Your cart is empty", add: "Add", addCart: "Add to cart", remove: "Remove", quantity: "Quantity", size: "Size", flavor: "Flavor", dip: "Dip", drinkOption: "Drink", regular: "Regular", large: "Large", salt: "Salted", cheese: "Cheese", caramel: "Caramel", salsa: "Salsa", bbq: "BBQ", cola: "Cola", zero: "Cola Zero", berry: "Berry", mango: "Mango", milk: "Milk", darkChocolate: "Dark", combos: "Combos", popcorn: "Popcorn", nachos: "Nachos", hot: "Hot Food", drinks: "Drinks", sides: "Sides", sweets: "Sweets", from: "From", chooseMovie: "Choose a film to complete booking", cartSaved: "Your cart is saved. Choose a film to complete your booking.", resume: "Resume booking", noFood: "No food added", paid: "Booking confirmed", bookingNumber: "Booking number", hall: "Hall", pickup: "Food pickup", orderNumber: "Order number", preparing: "Preparing", ready: "Ready for pickup", pickupHint: "Collect at the food counter 15 minutes before your movie.", simulateReady: "Simulate order ready", simulatePreparing: "Return order to preparing", newBooking: "New booking", ticketQr: "Ticket QR", pickupQr: "Food pickup QR", decrease: "Decrease", increase: "Increase", choose: "Choose", browseBranch: "Browse this menu", selectedCinema: "Selected cinema", foodCount: "items", payment: "Simulated payment • No money is charged", yourBooking: "Your booking", skipLink: "Skip to content", motionOff: "Motion paused by reduced-motion preference", browseMovies: "Browse movies", nowShowing: "Now Showing", comingSoon: "Coming Soon", movieStep: "Movie", reviewPay: "Review & pay", foodHeadline: "Order your snacks with your ticket. Pick them up ready.", foodLead: "Add popcorn, meals and drinks while you book, and skip the counter queue before the show.", s1: "Order", s1d: "Pick items from your cinema's menu after choosing seats, or skip the step.", s2: "Pay", s2d: "Pay for tickets and food in one checkout.", s3: "Pick up", s3d: "Show your pickup code at the food counter 15 minutes before the film.", viewMenu: "Browse the menu", toSeats: "Continue to seats", toFood: "Continue to food", toReview: "Review booking", footerNote: "Unofficial university prototype for a Business Communication course, unaffiliated with muvi Cinemas. Showtimes, prices, payment and order status are simulated.", early: "Book early", where: "Where?", chooseCinema: "Choose your cinema", allCinemas: "All cinemas", cartReady: "Your order is saved", cartNext: "Pick a film and showtime, and we will add your food to the booking", editCart: "Edit order", pickFilm: "Choose a film", inProgress: "Booking in progress", orders: "My bookings", ordersLead: "Your tickets and food orders on this device.", noOrders: "No bookings yet", noOrdersHint: "After you pay, your tickets and food orders will appear here.", upcoming: "Upcoming", past: "Past", viewTicket: "View ticket", hideTicket: "Hide ticket", ticketOnly: "Ticket only", bookedOn: "Booked on", clearHistory: "Clear history", picked: "Collected", bookHere: "Book a film here", pickupCounter: "Pickup counter" }
};
let lang = localStorage.getItem("movio-language") || "ar", theme = localStorage.getItem("movio-theme") || "dark";
if (!words[lang]) lang = "ar";
if (!["dark", "light"].includes(theme)) theme = "dark";
const t = (k) => words[lang][k] || k;
const branches = [{ id: "riyadh", ar: "الرياض بارك", en: "Riyadh Park", cityAr: "الرياض", cityEn: "Riyadh", price: 55, hall: 4 }, { id: "jeddah", ar: "مول العرب", en: "Mall of Arabia", cityAr: "جدة", cityEn: "Jeddah", price: 50, hall: 2 }, { id: "dammam", ar: "الظهران مول", en: "Dhahran Mall", cityAr: "الظهران", cityEn: "Dhahran", price: 45, hall: 3 }];
const fresh = () => ({ page: "home", step: 1, movie: "hunger-games", branch: "", date: "", time: "", seats: [], cart: [], category: "combos", reference: null, ready: false });
let state = fresh(), error = "", notice = "", menuOpen = false, modal = null, returnFocus = null;
try {
  const saved = JSON.parse(sessionStorage.getItem("movio-booking-v1"));
  if (saved && movies.some((m) => m.id === saved.movie)) { state = { ...fresh(), ...saved }; state.cart = (state.cart || []).filter((l) => products.some((p) => p.id === l.id)); }
} catch {
}
let orders = [];
try { orders = JSON.parse(localStorage.getItem("movio-orders")) || []; } catch {}
let openOrder = null;
const saveOrders = () => { try { localStorage.setItem("movio-orders", JSON.stringify(orders.slice(0, 30))); } catch {} };
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = localStorage.getItem("movio-pause") === "true" || reduced.matches;
const movie = () => movies.find((m) => m.id === state.movie), branch = () => branches.find((b) => b.id === state.branch), name = (x) => x[lang], img = (file) => /title|\.svg$/.test(file) ? `assets/${file}` : `assets/opt/${file.replace(/\.(jpe?g|png|webp)$/i, ".webp")}`;
const money = (n) => `<bdi>${Number(n).toFixed(2)}</bdi> <span class="currency">${lang === "ar" ? "ر.س" : "SAR"}</span>`;
const foodTotal = () => state.cart.reduce((n, l) => n + l.qty * l.price, 0), ticketTotal = () => state.seats.length * (branch()?.price || 0), total = () => foodTotal() + ticketTotal();
const meta = (m) => `${lang === "ar" ? m.genreAr : m.genreEn} · ${m.year}${m.duration ? " · " + m.duration + " " + t("min") : ""}`;
const dates = Array.from({ length: 5 }, (_, i) => {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() + i);
  return { id: d.toLocaleDateString("en-CA"), date: d, index: i };
});
const formatDate = (id) => {
  const d = dates.find((d2) => d2.id === id);
  return d ? new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-GB", { month: "short", day: "numeric", calendar: "gregory" }).format(d.date) : id;
};
const day = (d) => d.index === 0 ? t("today") : d.index === 1 ? t("tomorrow") : new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-GB", { weekday: "short" }).format(d.date);
const times = () => state.branch === "jeddah" ? ["16:30", "19:00", "21:30"] : state.branch === "dammam" ? ["15:00", "18:00", "20:30"] : ["16:00", "18:30", "21:00", "23:30"];
const reserved = (s) => ["A2", "A3", "B5", "C3", "C4", "D6", "E2", "F5"].includes(s);
const button = (action, label, attrs = "", cls = "") => `<button class="${cls}" data-action="${action}" ${attrs}>${label}</button>`;
const englishTitle = (m, tag = "h3") => `<${tag} class="film-title" dir="ltr" lang="en" ${tag === "h1" ? 'tabindex="-1"' : ""}>${m.name}</${tag}>`;
function persist() {
  sessionStorage.setItem("movio-booking-v1", JSON.stringify(state));
  localStorage.setItem("movio-language", lang);
  localStorage.setItem("movio-theme", theme);
  localStorage.setItem("movio-pause", paused);
}
function go(page, step = state.step) {
  history.pushState({ movio: true, page, step }, "", page === "booking" ? "#booking/" + step : "#" + page);
  state.page = page;
  state.step = step;
  menuOpen = false;
  error = "";
  notice = "";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector("h1")?.focus({ preventScroll: true });
}
function nav() {
  return `<header><div class="header-inner"><button class="brand" data-action="home" aria-label="MOVIO Cinema"><img src="assets/movio-icon.svg" alt=""><span class="wordmark"><img src="assets/movio-wordmark.svg" alt="MOVIO"><small>CINEMA</small></span></button><button class="mobile-menu icon-button" data-action="menu" aria-expanded="${menuOpen}" aria-controls="navigation" aria-label="${t("menu")}">☰</button><nav id="navigation" class="${menuOpen ? "open" : ""}" aria-label="${t("menu")}">${["movies", "cinemas", "food", "orders"].map((p) => button(p, t(p), `aria-current="${state.page === (p === "movies" ? "home" : p) ? "page" : "false"}"`)).join("")}</nav><div class="preferences">${state.page !== "booking" && state.seats.length && !state.reference ? button("resume", t("resume"), "", "resume") : ""}${button("language", lang === "ar" ? "EN" : "عربي", 'aria-label="' + (lang === "ar" ? "Switch to English" : "التبديل إلى العربية") + '"', "language")}${button("theme", theme === "dark" ? "☀" : "☾", `aria-label="${t(theme === "dark" ? "light" : "dark")}"`, "icon-button")}</div></div></header>`;
}
function cartBar() {
  if (state.reference || !["home", "cinemas"].includes(state.page)) return "";
  if (state.seats.length) return `<aside class="cart-bar" role="region" aria-label="${t("yourBooking")}"><div class="cart-bar-info"><img class="cart-bar-poster" src="${img(movie().image)}" alt=""><div><strong dir="ltr" lang="en" class="film-title">${movie().name}</strong><span>${t("inProgress")} · <bdi>${state.seats.join(", ")}</bdi> · ${money(total())}</span></div></div><div class="cart-bar-actions">${button("resume", t("resume"), "", "primary")}</div></aside>`;
  if (!state.cart.length) return "";
  const n = state.cart.reduce((a, l) => a + l.qty, 0);
  return `<aside class="cart-bar" role="region" aria-label="${t("cart")}"><div class="cart-bar-info"><span class="cart-bar-icon" aria-hidden="true">🍿</span><div><strong>${t("cartReady")} · <bdi>${n}</bdi> ${lang === "ar" ? (n === 1 ? "صنف" : n === 2 ? "صنفان" : n <= 10 ? "أصناف" : "صنفًا") : n === 1 ? "item" : "items"} · ${money(foodTotal())}</strong><span>${t("cartNext")}${branch() ? " · " + name(branch()) : ""}</span></div></div><div class="cart-bar-actions">${button("food", t("editCart"), "", "cart-bar-edit")}${button("pick-film", t("pickFilm"), "", "primary")}</div></aside>`;
}
function ordersPage() {
  const today = new Date().toLocaleDateString("en-CA");
  const card = (o) => {
    const m = movies.find((x) => x.id === o.movie), b = branches.find((x) => x.id === o.branch);
    if (!m || !b) return "";
    const upcoming = o.date >= today, open = openOrder === o.reference, items = o.cart.reduce((n, l) => n + l.qty, 0);
    const foodLines = o.cart.map((l) => { const p = products.find((x) => x.id === l.id); return p ? `<li><span><bdi>${l.qty}</bdi> × ${name(p)}</span><b>${money(l.qty * l.price)}</b></li>` : ""; }).join("");
    return `<article class="order-card ${open ? "open" : ""}"><div class="order-main"><img class="order-poster" src="${img(m.image)}" alt="" loading="lazy"><div class="order-info"><div class="order-tags"><span class="tag ${upcoming ? "tag-up" : ""}">${t(upcoming ? "upcoming" : "past")}</span>${o.cart.length ? `<span class="tag">${t(o.ready ? (upcoming ? "ready" : "picked") : "preparing")}</span>` : `<span class="tag">${t("ticketOnly")}</span>`}</div>${englishTitle(m, "h2")}<p>${name(b)} · ${t("hall")} ${b.hall} · <bdi>${formatDate(o.date)} ${o.time}</bdi></p><p>${t("seats")}: <bdi>${o.seats.join(", ")}</bdi>${items ? ` · ${t("food")}: <bdi>${items}</bdi>` : ""}</p><p class="order-ref">${t("bookingNumber")} <bdi>${o.reference}</bdi></p></div><div class="order-side"><strong>${money(o.total)}</strong>${button("order-toggle", t(open ? "hideTicket" : "viewTicket"), `data-id="${o.reference}" aria-expanded="${open}"`, open ? "secondary" : "primary")}</div></div>${open ? `<div class="order-detail"><div class="order-qr-block"><div class="qr" data-qr="${o.reference}-T" role="img" aria-label="${t("ticketQr")}"></div><span>${t("ticket")} · <bdi>${o.reference}-T</bdi></span></div>${o.cart.length ? `<div class="order-qr-block"><div class="qr" data-qr="${o.reference}-F" role="img" aria-label="${t("pickupQr")}"></div><span>${t("pickup")} · <bdi>${o.reference}-F</bdi></span></div><div class="order-food"><h3>${t("food")}</h3><ul>${foodLines}</ul><p>${t("pickupHint")}</p></div>` : ""}<div class="order-sum"><div><span>${t("tickets")} (<bdi>${o.seats.length}</bdi>)</span><b>${money(o.tickets)}</b></div><div><span>${t("foodTotal")}</span><b>${money(o.food)}</b></div><div class="order-total"><span>${t("total")}</span><b>${money(o.total)}</b></div><small>${t("bookedOn")} <bdi>${new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-GB", { dateStyle: "medium", timeStyle: "short", calendar: "gregory" }).format(o.createdAt)}</bdi></small></div></div>` : ""}</article>`;
  };
  const up = orders.filter((o) => o.date >= today), past = orders.filter((o) => o.date < today);
  return `<div class="orders-head"><div><h1 tabindex="-1">${t("orders")}</h1><p>${t("ordersLead")}</p></div>${orders.length ? button("clear-orders", t("clearHistory"), "", "text-button") : ""}</div>${orders.length ? `${up.length ? `<h2 class="orders-group">${t("upcoming")} <span class="count">${up.length}</span></h2><div class="orders-list">${up.map(card).join("")}</div>` : ""}${past.length ? `<h2 class="orders-group">${t("past")} <span class="count">${past.length}</span></h2><div class="orders-list">${past.map(card).join("")}</div>` : ""}` : `<div class="orders-empty"><span aria-hidden="true">🎟️</span><h2>${t("noOrders")}</h2><p>${t("noOrdersHint")}</p>${button("pick-film", t("browseMovies"), "", "primary")}</div>`}`;
}
function footer() {
  return `<footer><div class="footer-inner"><div class="footer-top"><span dir="ltr" class="footer-brand"><img src="assets/movio-wordmark.svg" alt="MOVIO" width="96" height="26"></span><nav aria-label="${t("menu")}">${["movies", "cinemas", "food", "orders"].map((p) => button(p, t(p))).join("")}</nav></div></div></footer>`;
}
function poster(m, i = 0) {
  const soon = m.status === "soon";
  return `<article class="movie-card" style="--i:${i}"><button class="poster" data-action="movie" data-id="${m.id}" aria-label="${t(soon ? "early" : "book")}: ${m.name}"><img src="${img(m.image)}" alt="" loading="lazy" decoding="async" width="300" height="450">${m.logo ? `<img class="poster-logo" src="${img(m.logo)}" alt="">` : ""}${soon ? `<span class="badge">${t("comingSoon")}</span>` : ""}<span class="poster-cta" aria-hidden="true">${t(soon ? "early" : "book")}</span></button>${englishTitle(m)}<p>${meta(m)}</p></article>`;
}
function rail(list, title, id) {
  return `<section class="film-section reveal ${revealed.has(id) ? "in seen" : ""}" data-reveal="${id}"><div class="section-head"><h2>${title} <span class="count">${list.length}</span></h2><div class="rail-buttons">${button("rail", "‹", `data-id="${id}" data-dir="-1" aria-label="${t("previous")}: ${title}"`, "icon-button")}${button("rail", "›", `data-id="${id}" data-dir="1" aria-label="${t("next")}: ${title}"`, "icon-button")}</div></div><div id="${id}" class="poster-rail" dir="ltr" tabindex="0" role="region" aria-label="${title}">${list.map(poster).join("")}${list.length > 3 ? `<div class="rail-clone" aria-hidden="true">${list.map(poster).join("").replaceAll("<button ", '<button tabindex="-1" ')}</div>` : ""}</div></section>`;
}
function home() {
  const showing = movies.filter((x) => x.status !== "soon"), soon = movies.filter((x) => x.status === "soon");
  const picks = ["966684", "1447980", "1447977", "966690"].map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const slides = heroIds.map((id) => movies.find((m) => m.id === id));
  const hero = `<section class="hero-stage" aria-roledescription="carousel" aria-label="${t("featured")}"><div class="hero-slides">${slides.map((m, i) => `<article class="hero-slide ${i === heroIndex ? "active" : ""}" aria-roledescription="slide" aria-label="${i + 1} / ${slides.length}" ${i === heroIndex ? "" : 'aria-hidden="true" inert'}><div class="hero-bg ${m.banner ? "" : "blurred"}"><img src="${img(m.banner || m.image)}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div><div class="hero-inner"><div class="hero-copy"><span class="eyebrow">${t(m.status === "soon" ? "comingSoon" : "nowShowing")}</span>${englishTitle(m, i === heroIndex ? "h1" : "h2")}<p class="hero-meta">${meta(m)}</p>${m.desc ? `<p class="hero-desc">${lang === "ar" ? m.desc : m.descEn || ""}</p>` : ""}<div class="hero-actions">${button("movie", t(m.status === "soon" ? "early" : "book"), `data-id="${m.id}"`, "primary")}${button("food", t("food"), "", "ghost")}</div></div>${m.banner ? "" : `<img class="hero-poster" src="${img(m.image)}" alt="" loading="lazy">`}</div></article>`).join("")}</div><div class="hero-controls"><div class="hero-dots">${slides.map((m, i) => `<button class="hero-dot ${i === heroIndex ? "active" : ""}" data-action="hero" data-id="${i}" aria-label="${m.name}" aria-current="${i === heroIndex}"><span></span></button>`).join("")}</div>${button("motion", paused ? "▶" : "Ⅱ", `aria-pressed="${paused}" aria-label="${t(paused ? "play" : "pause")}" ${reduced.matches ? "disabled" : ""}`, "icon-button hero-pause")}</div></section>`;
  const where = `<div class="where-bar"><label for="home-branch"><span class="where-tag">${t("where")}</span><span class="sr-only">${t("selectCinema")}</span></label><select id="home-branch"><option value="">${t("chooseCinema")}</option>${branches.map((b) => `<option value="${b.id}" ${b.id === state.branch ? "selected" : ""}>${name(b)} · ${lang === "ar" ? b.cityAr : b.cityEn}</option>`).join("")}</select>${button("cinemas", t("allCinemas"), "", "where-link")}</div>`;
  return `${hero}<div class="container">${where}${rail(showing, t("nowShowing"), "rail-a")}${rail(soon, t("comingSoon"), "rail-b")}<section class="food-promo reveal ${revealed.has("food") ? "in" : ""}" data-reveal="food" aria-labelledby="food-promo-title"><div class="food-promo-copy"><span class="eyebrow">${t("food")}</span><h2 id="food-promo-title">${t("foodHeadline")}</h2><p>${t("foodLead")}</p><ol class="three-steps">${[1, 2, 3].map((n) => `<li><b>${n}</b><div><strong>${t("s" + n)}</strong><span>${t("s" + n + "d")}</span></div></li>`).join("")}</ol>${button("food", t("viewMenu"), "", "primary")}</div><div class="food-promo-art" aria-hidden="true">${picks.map((p) => `<img src="${img(p.image)}" alt="" loading="lazy" decoding="async">`).join("")}</div></section></div>`;
}
const heroIds = ["hunger-games", "dune-part-three", "the-super-mario-galaxy-movie", "zootopia-2"];
let heroIndex = 0, heroTimer = null;
const revealed = new Set();
function setHero(i) {
  heroIndex = (i + heroIds.length) % heroIds.length;
  document.querySelectorAll(".hero-slide").forEach((el, n) => { const on = n === heroIndex; el.classList.toggle("active", on); el.inert = !on; if (on) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true"); });
  document.querySelectorAll(".hero-dot").forEach((el, n) => { el.classList.toggle("active", n === heroIndex); el.setAttribute("aria-current", n === heroIndex); });
}
function startHero() {
  clearInterval(heroTimer);
  const stage = document.querySelector(".hero-stage");
  if (!stage) return;
  stage.classList.toggle("is-paused", paused || reduced.matches);
  let hold = false;
  const on = () => { hold = true; stage.classList.add("is-held"); }, off = () => { hold = false; stage.classList.remove("is-held"); };
  stage.addEventListener("pointerenter", on); stage.addEventListener("pointerleave", off);
  stage.addEventListener("focusin", on); stage.addEventListener("focusout", off);
  let x0 = null;
  stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) setHero(heroIndex + (dx < 0 ? 1 : -1) * (lang === "ar" ? -1 : 1)); x0 = null; });
  heroTimer = setInterval(() => { if (!paused && !reduced.matches && !hold && !document.hidden) setHero(heroIndex + 1); }, 7000);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealed.add(e.target.dataset.reveal); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}
function cinemaCards() {
  return `<h1 tabindex="-1">${t("cinemas")}</h1><div class="cinema-grid">${branches.map((b) => `<article class="cinema-card ${b.id === state.branch ? "is-selected" : ""}"><div class="cinema-content"><p class="cinema-city">${lang === "ar" ? b.cityAr : b.cityEn}</p><h2>${name(b)}</h2><ul class="cinema-facts"><li><span>${t("tickets")}</span><b>${money(b.price)}</b></li><li><span>${t("pickup")}</span><b>${t("pickupCounter")}</b></li></ul><div class="cinema-actions">${button("cinema-book", t("bookHere"), `data-id="${b.id}"`, "primary")}${button("cinema-menu", t("browseBranch"), `data-id="${b.id}"`, "secondary")}</div></div></article>`).join("")}</div>`;
}
const stepKeys = ["screening", "seats", "food", "review", "ticket"];
function progress() {
  const labels = ["movieStep", "screening", "seats", "food", "reviewPay", "ticket"];
  return `<nav aria-label="${t("step")}"><ol class="steps">${labels.map((k, i) => { const n = i; const cur = state.step === n, done = n < state.step; const inner = `<b>${done ? "✓" : n + 1}</b><span>${t(k)}</span>`; return `<li class="${cur ? "current" : done ? "complete" : ""}">${done && state.step < 5 ? button(n === 0 ? "movies" : "step", inner, n === 0 ? "" : `data-step="${n}"`) : `<span class="step-label" ${cur ? 'aria-current="step"' : ""}>${inner}</span>`}</li>`; }).join("")}</ol></nav>`;
}
function screening() {
  return `<h1 tabindex="-1">${t("chooseShow")}</h1><div class="selected-film"><img src="${img(movie().image)}" alt=""> <div>${englishTitle(movie(), "h2")}<p>${meta(movie())}</p>${button("movies", t("changeMovie"), "", "text-button")}</div></div><fieldset><legend>${t("selectCinema")}</legend><div class="choices branches">${branches.map((b) => button("branch", `${name(b)}<small>${lang === "ar" ? b.cityAr : b.cityEn}</small>`, `data-id="${b.id}" aria-pressed="${b.id === state.branch}"`)).join("")}</div></fieldset>${state.branch ? `<fieldset><legend>${t("date")}</legend><div class="choices dates">${dates.map((d) => button("date", `${day(d)}<small>${formatDate(d.id)}</small>`, `data-id="${d.id}" aria-pressed="${d.id === state.date}"`)).join("")}</div></fieldset>` : ""}${state.date ? `<fieldset><legend>${t("time")}</legend><div class="choices times" dir="ltr">${times().map((time) => button("time", time, `data-id="${time}" aria-pressed="${time === state.time}"`)).join("")}</div></fieldset>` : ""}`;
}
function seatMap() {
  return `<h1 tabindex="-1">${t("chooseSeats")}</h1><div class="seat-map"><div class="screen">${t("screen")}</div><div class="seat-scroll"><div class="seat-grid" dir="ltr">${"ABCDEF".split("").map((row) => `<div class="seat-row"><span>${row}</span>${Array.from({ length: 8 }, (_, i) => {
    const s = row + (i + 1);
    return button("seat", s, `data-id="${s}" aria-label="${t("seat")} ${s}${reserved(s) ? " " + t("reserved") : ""}" aria-pressed="${state.seats.includes(s)}" ${reserved(s) ? "disabled" : ""}`, `seat ${state.seats.includes(s) ? "chosen" : ""} ${i === 3 ? "aisle" : ""}`);
  }).join("")}<span>${row}</span></div>`).join("")}</div></div><div class="seat-legend"><span>□ ${t("available")}</span><span>■ ${t("selected")}</span><span class="reserved-legend">▧ ${t("reserved")}</span></div></div>`;
}
const categories = ["combos", "popcorn", "nachos", "hot", "drinks", "sides", "sweets"];
function productCard(p) {
  return `<article class="product-card"><img src="${img(p.image)}" alt="${name(p)}" loading="lazy" decoding="async"><div><h3>${name(p)}</h3><div class="product-bottom"><span>${money(p.price)}</span>${button("product", t("add"), `data-id="${p.id}" aria-label="${t("add")}: ${name(p)}"`, "add-button")}</div></div></article>`;
}
function optionText(line) {
  return Object.values(line.options).map((k) => t(k)).join(" · ");
}
function cart() {
  return `<aside class="cart-panel"><h2>${t("cart")} <span class="count">${state.cart.reduce((n, l) => n + l.qty, 0)}</span></h2>${state.cart.length ? state.cart.map((l) => {
    const p = products.find((p2) => p2.id === l.id);
    return `<div class="cart-line"><div class="cart-line-head"><strong>${name(p)}</strong><span>${money(l.price * l.qty)}</span></div><small>${optionText(l)}</small><div class="cart-controls"><div class="quantity">${button("cart-minus", "−", `data-key="${l.key}" aria-label="${t("decrease")}: ${name(p)}"`)}<bdi>${l.qty}</bdi>${button("cart-plus", "+", `data-key="${l.key}" aria-label="${t("increase")}: ${name(p)}" ${l.qty >= 10 ? "disabled" : ""}`)}</div>${button("remove", t("remove"), `data-key="${l.key}"`, "text-button")}</div></div>`;
  }).join("") : `<div class="empty-cart"><span aria-hidden="true">▢</span><p>${t("emptyCart")}</p></div>`}<div class="cart-total"><strong>${t("foodTotal")}</strong><strong>${money(foodTotal())}</strong></div></aside>`;
}
function foodPage(booking2 = false) {
  return `<div class="food-top"><h1 tabindex="-1">${booking2 ? t("chooseFood") : t("food")}</h1>${booking2 ? button("skip", t("skip"), "", "text-button skip-food") : ""}</div><label class="branch-select">${t("selectedCinema")}<select id="food-branch" aria-label="${t("selectCinema")}">${branches.map((b) => `<option value="${b.id}" ${b.id === state.branch ? "selected" : ""}>${name(b)} · ${lang === "ar" ? b.cityAr : b.cityEn}</option>`).join("")}</select></label><div class="food-layout"><div class="menu-browser"><div class="categories" role="tablist" aria-label="${t("food")}">${categories.map((c) => button("category", t(c), `data-id="${c}" id="tab-${c}" role="tab" aria-selected="${state.category === c}" aria-controls="product-grid" tabindex="${state.category === c ? 0 : -1}"`)).join("")}</div><section id="product-grid" role="tabpanel" aria-labelledby="tab-${state.category}" class="product-grid">${products.filter((p) => p.category === state.category).map(productCard).join("")}</section></div>${cart()}</div>${!booking2 ? `<div class="standalone-action"><strong>${t("foodTotal")} ${money(foodTotal())}</strong>${button("food-continue", state.seats.length ? t("resume") : t("pickFilm"), "", "primary")}</div>` : ""}`;
}
function bookingSummary() {
  return `<aside class="booking-summary"><h2>${t("yourBooking")}</h2>${englishTitle(movie(), "h3")}<p>${branch() ? name(branch()) : t("selectCinema")}</p><p><bdi>${formatDate(state.date)} ${state.time}</bdi></p><p><bdi>${state.seats.join(", ") || "—"}</bdi></p><div><span>${t("tickets")} (${state.seats.length})</span><b>${money(ticketTotal())}</b></div><div><span>${t("foodTotal")}</span><b>${money(foodTotal())}</b></div><div class="summary-total"><strong>${t("total")}</strong><strong>${money(total())}</strong></div></aside>`;
}
function context() {
  return `<div class="booking-context">${englishTitle(movie(), "strong")}<span>${branch() ? name(branch()) : ""} <bdi>${formatDate(state.date)} ${state.time}</bdi>${state.seats.length ? " · <bdi>" + state.seats.join(", ") + "</bdi>" : ""}</span></div>`;
}
function review() {
  return `<h1 tabindex="-1">${t("reviewTitle")}</h1><section class="review-card"><div class="review-head"><h2>${t("screening")}</h2>${button("step", t("change"), 'data-step="1"', "text-button")}</div>${englishTitle(movie(), "h3")}<p>${name(branch())} · ${t("hall")} ${branch().hall}</p><p><bdi>${formatDate(state.date)} · ${state.time}</bdi></p></section><section class="review-card"><div class="review-head"><h2>${t("seats")}</h2>${button("step", t("change"), 'data-step="2"', "text-button")}</div><p><bdi>${state.seats.join(", ")}</bdi></p><p>${state.seats.length} × ${money(branch().price)} <strong>${money(ticketTotal())}</strong></p></section><section class="review-card"><div class="review-head"><h2>${t("food")}</h2>${button("step", t("change"), 'data-step="3"', "text-button")}</div>${state.cart.length ? state.cart.map((l) => `<div class="review-food"><span>${l.qty} × ${name(products.find((p) => p.id === l.id))}<small>${optionText(l)}</small></span><strong>${money(l.qty * l.price)}</strong></div>`).join("") : `<p>${t("noFood")}</p>`}</section><p class="payment-note">🔒 ${t("payment")}</p>`;
}
function actionbar() {
  return `<div class="actionbar"><div><small>${t("total")}</small><strong data-testid="running-total">${money(total())}</strong></div><div class="action-buttons">${state.step > 1 ? button("back", t("back"), "", "secondary") : ""}${state.step === 3 ? button("skip", t("skip"), "", "mobile-skip text-button") : ""}${button("next", t(["", "toSeats", "toFood", "toReview", "pay"][state.step]), "", "primary")}</div></div>`;
}
function confirmation() {
  return `<section class="confirmation"><div class="confirmation-heading"><span class="checkmark" aria-hidden="true">✓</span><h1 tabindex="-1">${t("paid")}</h1><p>${t("bookingNumber")} <bdi>${state.reference}</bdi></p></div><div class="confirmation-grid ${state.cart.length ? "has-food" : ""}"><section class="digital-ticket"><div class="ticket-top"><span class="ticket-brand" dir="ltr">MOVIO CINEMA</span><span>${t("ticket")}</span></div><div class="ticket-film"><img src="${img(movie().image)}" alt=""> <div>${englishTitle(movie(), "h2")}<p>${name(branch())} · ${t("hall")} ${branch().hall}</p><p><bdi>${formatDate(state.date)} · ${state.time}</bdi></p><strong><bdi>${state.seats.join(", ")}</bdi></strong></div></div><div class="ticket-bottom"><div id="ticket-qr" class="qr" role="img" aria-label="${t("ticketQr")}"></div><div><span>${t("total")}</span><strong>${money(total())}</strong><bdi>${state.reference}-T</bdi></div></div></section>${state.cart.length ? `<section class="pickup-card"><div class="review-head"><h2>${t("pickup")}</h2><span class="status ${state.ready ? "ready" : ""}">${t(state.ready ? "ready" : "preparing")}</span></div><p>${t("orderNumber")} <bdi>${state.reference}-F</bdi></p><div class="pickup-code"><div id="pickup-qr" class="qr" role="img" aria-label="${t("pickupQr")}"></div><p>${t("pickupHint")}</p></div>${state.cart.map((l) => `<p>${l.qty} × ${name(products.find((p) => p.id === l.id))}</p>`).join("")}${button("ready", t(state.ready ? "simulatePreparing" : "simulateReady"), "", "secondary")}</section>` : ""}</div>${button("new", t("newBooking"), "", "primary")}</section>`;
}
function booking() {
  if (state.step === 5) return progress() + confirmation();
  const body = state.step === 1 ? screening() : state.step === 2 ? seatMap() : state.step === 3 ? foodPage(true) : review();
  return `${progress()}${state.step > 1 ? context() : ""}<div class="booking-layout ${state.step === 3 ? "food-booking" : ""}"><div class="booking-content">${body}</div>${state.step === 3 ? "" : bookingSummary()}</div>${actionbar()}`;
}
function optionGroups(p) {
  const groups = [];
  if (["popcorn", "drinks"].includes(p.category) && !["966692", "1447986", "1494949"].includes(p.id)) groups.push({ label: "size", values: [["regular", 0], ["large", 6]] });
  if (p.category === "popcorn" && p.id !== "1494949") groups.push({ label: "flavor", values: [["salt", 0], ["cheese", 2], ["caramel", 3]] });
  if (["nachos", "hot", "sides"].includes(p.category)) groups.push({ label: "dip", values: [["cheese", 0], ["salsa", 0], ["bbq", 0]] });
  if (p.category === "combos") groups.push({ label: "drinkOption", values: [["cola", 0], ["zero", 0]] });
  if (p.category === "drinks" && p.id !== "966692" && p.id !== "1447986") groups.push({ label: "flavor", values: [["966697", "966696"].includes(p.id) ? ["berry", 0] : ["cola", 0], ["966697", "966696"].includes(p.id) ? ["mango", 0] : ["zero", 0]] });
  if (p.id === "chocolate") groups.push({ label: "flavor", values: [["milk", 0], ["darkChocolate", 0]] });
  return groups;
}
function modalPrice() {
  const p = products.find((p2) => p2.id === modal.id);
  return p.price + optionGroups(p).reduce((n, g) => n + (g.values.find((v) => v[0] === modal.options[g.label])?.[1] || 0), 0);
}
function modalView() {
  const p = products.find((p2) => p2.id === modal.id);
  return `<dialog id="product-dialog" aria-labelledby="dialog-title"><button class="dialog-close icon-button" data-action="close" aria-label="${t("close")}">×</button><img class="dialog-image" src="${img(p.image)}" alt="${name(p)}"><div class="dialog-body"><h2 id="dialog-title">${name(p)}</h2>${optionGroups(p).map((g) => `<label class="option-label">${t(g.label)}<select data-option="${g.label}">${g.values.map(([v, extra]) => `<option value="${v}" ${modal.options[g.label] === v ? "selected" : ""}>${t(v)}${extra ? " + " + extra + " " + (lang === "ar" ? "ر.س" : "SAR") : ""}</option>`).join("")}</select></label>`).join("")}<div class="dialog-quantity"><span>${t("quantity")}</span><div class="quantity">${button("modal-minus", "−", `aria-label="${t("decrease")}" ${modal.qty === 1 ? "disabled" : ""}`)}<output>${modal.qty}</output>${button("modal-plus", "+", `aria-label="${t("increase")}" ${modal.qty === 10 ? "disabled" : ""}`)}</div></div>${button("add-cart", `${t("addCart")} · ${money(modalPrice() * modal.qty)}`, "", "primary modal-add")}</div></dialog>`;
}
let stopRails = () => {
};
function render() {
  const oldImages = /* @__PURE__ */ new Map();
  document.querySelectorAll("#app img").forEach((i) => {
    const list = oldImages.get(i.getAttribute("src")) || [];
    list.push(i);
    oldImages.set(i.getAttribute("src"), list);
  });
  const railOffsets = Object.fromEntries([...document.querySelectorAll(".poster-rail")].map((r) => [r.id, r.scrollLeft]));
  const y = window.scrollY, seatX = document.querySelector(".seat-scroll")?.scrollLeft || 0, catX = document.querySelector(".categories")?.scrollLeft || 0;
  stopRails();
  persist();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = theme;
  document.title = "MOVIO Cinema | " + t(state.page === "booking" ? stepKeys[state.step - 1] : state.page === "home" ? "movies" : state.page);
  document.querySelector(".skip").textContent = t("skipLink");
  app.innerHTML = `${nav()}<main id="main" class="page ${state.page}">${error ? `<p class="alert" role="alert">${t(error)}</p>` : ""}${notice ? `<p class="notice" role="status">${t(notice)}</p>` : ""}${state.page === "home" ? home() : state.page === "orders" ? ordersPage() : state.page === "cinemas" ? cinemaCards() : state.page === "food" ? foodPage() : booking()}</main>${cartBar()}${footer()}${modal ? modalView() : ""}`;
  document.querySelectorAll("#app img").forEach((i) => {
    const old = oldImages.get(i.getAttribute("src"))?.shift();
    if (old) {
      for (const a of [...old.attributes]) if (a.name !== "src") old.removeAttribute(a.name);
      for (const a of [...i.attributes]) if (a.name !== "src") old.setAttribute(a.name, a.value);
      i.replaceWith(old);
    }
  });
  for (const [id, x] of Object.entries(railOffsets)) {
    const r = document.getElementById(id);
    if (r) r.scrollLeft = x;
  }
  if (document.querySelector(".seat-scroll")) document.querySelector(".seat-scroll").scrollLeft = seatX;
  if (document.querySelector(".categories")) document.querySelector(".categories").scrollLeft = catX;
  window.scrollTo({ top: y, behavior: "instant" });
  if (modal) {
    const d = document.querySelector("dialog");
    d.showModal();
    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeModal();
    });
  }
  if (state.page === "home") { startRails(); startHero(); } else clearInterval(heroTimer);
  document.querySelector("header")?.classList.toggle("over-hero", state.page === "home" && window.scrollY < 40);
  if ((state.page === "booking" && state.step === 5) || state.page === "orders") renderQrs();
}
async function renderQrs() {
  const targets = [...[["ticket-qr", "T"], ["pickup-qr", "F"]].map(([id, suffix]) => [document.getElementById(id), `${state.reference}-${suffix}`]), ...[...document.querySelectorAll("[data-qr]")].map((el) => [el, el.dataset.qr])];
  for (const [el, code] of targets) {
    if (el) {
      const svg = await QRCode.toString(`MOVIO-DEMO:${code}`, { type: "svg", margin: 2, width: 144, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
      if (el.isConnected) el.innerHTML = svg;
    }
  }
}
// eased glide (easeInOutCubic) — native smooth scroll is too abrupt for a cinema row
function glide(r, delta, ms = 1100) {
  if (reduced.matches) { r.scrollLeft += delta; return; }
  cancelAnimationFrame(Number(r.dataset.anim || 0));
  const from = r.scrollLeft, t0 = performance.now(), ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  r.dataset.gliding = "true";
  const tick = (now) => {
    const t = Math.min(1, (now - t0) / ms);
    r.scrollLeft = from + delta * ease(t);
    if (t < 1) r.dataset.anim = requestAnimationFrame(tick);
    else r.dataset.gliding = "false";
  };
  r.dataset.anim = requestAnimationFrame(tick);
}
function startRails() {
  const rails = [...document.querySelectorAll(".poster-rail")].filter((r) => r.querySelector(".rail-clone"));
  const clean = [];
  const loop = (r) => r.querySelector(".rail-clone .movie-card").offsetLeft - r.querySelector(".movie-card").offsetLeft;
  // wrap only when the rail is at rest, never during a smooth scroll (that fight caused the shaking)
  const wrap = (r) => {
    const w = loop(r);
    if (w <= 0) return;
    if (r.scrollLeft >= w) r.scrollTo({ left: r.scrollLeft - w, behavior: "instant" });
  };
  // exactly one featured card: the one nearest the rail centre
  const paint = (r) => {
    const box = r.getBoundingClientRect(), mid = box.left + box.width / 2;
    let best = null, bestD = Infinity;
    for (const c of r.querySelectorAll(".movie-card")) {
      const b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid);
      if (d < bestD) { bestD = d; best = c; }
    }
    r.querySelectorAll(".movie-card.is-focus").forEach((c) => c !== best && c.classList.remove("is-focus"));
    best?.classList.add("is-focus");
  };
  for (const r of rails) {
    r.dataset.hold = "false";
    let rest = 0;
    const on = () => (r.dataset.hold = "true"), off = () => (r.dataset.hold = "false");
    const settle = () => { clearTimeout(rest); rest = setTimeout(() => { if (r.dataset.gliding === "true") return; wrap(r); paint(r); }, 140); };
    for (const [e, f] of [["pointerenter", on], ["focusin", on], ["touchstart", on], ["pointerleave", off], ["focusout", off], ["touchend", off], ["scroll", settle]]) {
      r.addEventListener(e, f, { passive: true });
      clean.push(() => r.removeEventListener(e, f));
    }
    clean.push(() => clearTimeout(rest));
    paint(r);
  }
  const timer = setInterval(() => {
    if (paused || reduced.matches || document.hidden) return;
    rails.forEach((r, i) => {
      if (r.dataset.hold === "true" || Date.now() < Number(r.dataset.manual || 0)) return;
      setTimeout(() => {
        if (r.dataset.hold === "true" || !r.isConnected) return;
        wrap(r);
        paint(r);
        const card = r.querySelector(".movie-card"), all = [...r.querySelectorAll(".movie-card")];
        const cur = r.querySelector(".movie-card.is-focus"), next = all[all.indexOf(cur) + 1];
        if (cur && next) { cur.classList.remove("is-focus"); next.classList.add("is-focus"); }
        glide(r, card.getBoundingClientRect().width + 18);
      }, i * 600);
    });
  }, 3600);
  const resize = () => rails.forEach(paint);
  addEventListener("resize", resize);
  stopRails = () => {
    clearInterval(timer);
    removeEventListener("resize", resize);
    clean.forEach((f) => f());
  };
}
function changeScreen(field, value) {
  if (state[field] === value) return;
  const hadSeats = state.seats.length, hadFood = state.cart.length;
  if (field === "branch") {
    state.date = "";
    state.time = "";
    state.cart = [];
    if (hadSeats || hadFood) notice = "clearedBranch";
  } else {
    if (field === "date") state.time = "";
    if (hadSeats) notice = "clearedSeats";
  }
  state[field] = value;
  state.seats = [];
  error = "";
  render();
}
function closeModal() {
  const id = modal?.id;
  modal = null;
  document.querySelector("dialog")?.close();
  document.querySelector("dialog")?.remove();
  document.querySelector(`[data-action="product"][data-id="${id}"]`)?.focus({ preventScroll: true });
}
function beginMovie(id) {
  if (state.reference) state = fresh();
  if (state.movie !== id) {
    state.movie = id;
    state.date = "";
    state.time = "";
    state.seats = [];
  }
  go("booking", 1);
}
app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const a = el.dataset.action, id = el.dataset.id;
  if (a === "menu") {
    menuOpen = !menuOpen;
    document.querySelector("#navigation").classList.toggle("open", menuOpen);
    el.setAttribute("aria-expanded", menuOpen);
    return;
  }
  if (a === "language") {
    lang = lang === "ar" ? "en" : "ar";
    render();
    return;
  }
  if (a === "theme") {
    theme = theme === "dark" ? "light" : "dark";
    render();
    return;
  }
  if (a === "home" || a === "movies") {
    go("home");
    return;
  }
  if (a === "cinemas") {
    if (state.reference) state = fresh();
    go("cinemas");
    return;
  }
  if (a === "food" || a === "cinema-menu") {
    if (state.reference) state = fresh();
    if (a === "cinema-menu" && state.branch !== id) {
      changeScreen("branch", id);
    } else if (!state.branch) state.branch = "riyadh";
    go("food");
    return;
  }
  if (a === "resume") {
    go("booking", state.step === 5 ? 1 : state.step);
    return;
  }
  if (a === "movie") {
    beginMovie(id);
    return;
  }
  if (a === "cinema-book") {
    if (state.branch !== id) changeScreen("branch", id);
    go("home");
    document.querySelector(".where-bar")?.scrollIntoView({ block: "start" });
    return;
  }
  if (a === "orders") {
    if (state.reference) state = fresh();
    openOrder = null;
    go("orders");
    return;
  }
  if (a === "order-toggle") {
    openOrder = openOrder === id ? null : id;
    render();
    document.querySelector(`[data-action="order-toggle"][data-id="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (a === "clear-orders") {
    if (!confirm(lang === "ar" ? "مسح كل الحجوزات من هذا الجهاز؟" : "Clear all bookings from this device?")) return;
    orders = [];
    saveOrders();
    render();
    return;
  }
  if (a === "pick-film") {
    if (state.page !== "home") go("home");
    requestAnimationFrame(() => document.querySelector("#rail-a")?.closest(".film-section")?.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "center" }));
    return;
  }
  if (a === "hero") {
    setHero(Number(id));
    return;
  }
  if (a === "motion") {
    paused = !paused;
    render();
    return;
  }
  if (a === "rail") {
    const rail2 = document.getElementById(id);
    rail2.dataset.manual = Date.now() + 15e3;
    const dir = Number(el.dataset.dir), card = rail2.querySelector(".movie-card");
    const stepW = card ? card.getBoundingClientRect().width + 18 : 240;
    if (dir < 0 && rail2.scrollLeft < stepW * 3) rail2.scrollLeft += (rail2.querySelector(".rail-clone .movie-card")?.offsetLeft - card.offsetLeft) || 0;
    glide(rail2, dir * stepW * Math.max(1, Math.floor(rail2.clientWidth / stepW) - 1), 900);
    return;
  }
  if (["branch", "date", "time"].includes(a)) {
    changeScreen(a, id);
    return;
  }
  if (a === "seat") {
    const selected = state.seats.includes(id);
    if (!selected && state.seats.length >= 8) {
      error = "seatLimit";
      render();
      return;
    }
    state.seats = selected ? state.seats.filter((s) => s !== id) : [...state.seats, id].sort();
    error = "";
    notice = "";
    render();
    document.querySelector(`[data-action="seat"][data-id="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (a === "step") {
    go("booking", Number(el.dataset.step));
    return;
  }
  if (a === "back") {
    go("booking", state.step - 1);
    return;
  }
  if (a === "category") {
    state.category = id;
    render();
    document.getElementById("tab-" + id)?.focus({ preventScroll: true });
    return;
  }
  if (a === "product") {
    returnFocus = el;
    const p = products.find((p2) => p2.id === id);
    modal = { id, qty: 1, options: Object.fromEntries(optionGroups(p).map((g) => [g.label, g.values[0][0]])) };
    render();
    return;
  }
  if (a === "close") {
    closeModal();
    return;
  }
  if (a === "modal-minus" || a === "modal-plus") {
    modal.qty += a === "modal-plus" ? 1 : -1;
    render();
    return;
  }
  if (a === "add-cart") {
    const key = modal.id + "-" + Object.values(modal.options).join("-"), line = state.cart.find((l) => l.key === key);
    if (line) line.qty = Math.min(10, line.qty + modal.qty);
    else state.cart.push({ key, id: modal.id, options: { ...modal.options }, qty: modal.qty, price: modalPrice() });
    modal = null;
    render();
    document.querySelector(`[data-action="product"][data-id="${state.cart.at(-1).id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (["cart-minus", "cart-plus", "remove"].includes(a)) {
    const l = state.cart.find((l2) => l2.key === el.dataset.key);
    if (a === "remove") state.cart = state.cart.filter((l2) => l2.key !== el.dataset.key);
    else {
      l.qty += a === "cart-plus" ? 1 : -1;
      state.cart = state.cart.filter((l2) => l2.qty > 0);
    }
    render();
    return;
  }
  if (a === "skip") {
    state.cart = [];
    go("booking", 4);
    return;
  }
  if (a === "food-continue") {
    if (state.seats.length) go("booking", 4);
    else {
      go("home");
      requestAnimationFrame(() => document.querySelector(".where-bar")?.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "start" }));
    }
    return;
  }
  if (a === "next") {
    if (state.step > 1 && (!state.branch || !state.date || !state.time)) {
      state.step = 1;
      error = "needScreening";
      render();
      return;
    }
    if (state.step > 2 && !state.seats.length) {
      state.step = 2;
      error = "needSeats";
      render();
      return;
    }
    if (state.step === 1 && (!state.branch || !state.date || !state.time)) {
      error = "needScreening";
      render();
      return;
    }
    if (state.step === 2 && !state.seats.length) {
      error = "needSeats";
      render();
      return;
    }
    if (state.step === 4) {
      state.reference = "MV-" + crypto.randomUUID().slice(0, 8).toUpperCase();
      state.ready = false;
      orders.unshift({ reference: state.reference, movie: state.movie, branch: state.branch, date: state.date, time: state.time, seats: [...state.seats], cart: state.cart.map((l) => ({ ...l })), tickets: ticketTotal(), food: foodTotal(), total: total(), ready: false, createdAt: Date.now() });
      saveOrders();
    }
    go("booking", state.step + 1);
    return;
  }
  if (a === "ready") {
    state.ready = !state.ready;
    const o = orders.find((x) => x.reference === state.reference);
    if (o) { o.ready = state.ready; saveOrders(); }
    render();
    return;
  }
  if (a === "new") {
    state = fresh();
    go("home");
  }
});
app.addEventListener("change", (e) => {
  if (e.target.id === "home-branch") {
    if (e.target.value) changeScreen("branch", e.target.value);
    return;
  }
  if (e.target.id === "food-branch") {
    const inBooking = state.page === "booking";
    changeScreen("branch", e.target.value);
    if (inBooking) {
      state.step = 1;
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return;
  }
  if (e.target.dataset.option && modal) {
    modal.options[e.target.dataset.option] = e.target.value;
    document.querySelector(".modal-add").innerHTML = `${t("addCart")} · ${money(modalPrice() * modal.qty)}`;
  }
});
app.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpen) {
    menuOpen = false;
    document.querySelector("#navigation").classList.remove("open");
    const b = document.querySelector(".mobile-menu");
    b.setAttribute("aria-expanded", "false");
    b.focus();
  }
  if (e.target.closest(".hero-dots") && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    setHero(heroIndex + (e.key === "ArrowRight" ? 1 : -1) * (lang === "ar" ? -1 : 1));
    document.querySelectorAll(".hero-dot")[heroIndex].focus();
  }
  const rail2 = e.target.closest(".poster-rail");
  if (rail2 && e.target === rail2 && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
    e.preventDefault();
    rail2.dataset.manual = Date.now() + 15e3;
    rail2.scrollTo({ left: e.key === "Home" ? 0 : e.key === "End" ? rail2.scrollWidth : rail2.scrollLeft + (e.key === "ArrowRight" ? 240 : -240), behavior: reduced.matches ? "instant" : "smooth" });
  }
  if (e.target.role === "tab" && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
    e.preventDefault();
    const i = categories.indexOf(state.category), delta = (e.key === "ArrowRight" ? 1 : -1) * (lang === "ar" ? -1 : 1);
    state.category = e.key === "Home" ? categories[0] : e.key === "End" ? categories.at(-1) : categories[(i + delta + categories.length) % categories.length];
    render();
    document.getElementById("tab-" + state.category).focus();
  }
});
reduced.addEventListener("change", () => {
  if (reduced.matches) paused = true;
  render();
});
history.replaceState({ movio: true, page: state.page, step: state.step }, "", state.page === "booking" ? "#booking/" + state.step : "#" + state.page);
window.addEventListener("popstate", (e) => {
  if (!e.state?.movio) return;
  state.page = e.state.page;
  state.step = e.state.step;
  if (state.page === "booking") {
    if (state.reference) state.step = 5;
    else if (!state.branch || !state.date || !state.time) state.step = 1;
    else if (!state.seats.length && state.step > 2) state.step = 2;
  }
  if (state.page === "food" && !state.branch) state.branch = "riyadh";
  menuOpen = false;
  error = "";
  notice = "";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector("h1")?.focus({ preventScroll: true });
});
render();

window.addEventListener("scroll", () => { document.querySelector("header")?.classList.toggle("over-hero", state.page === "home" && window.scrollY < 40); }, { passive: true });
