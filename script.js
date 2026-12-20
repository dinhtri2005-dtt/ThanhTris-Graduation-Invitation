// EDIT THIS EMAIL ADDRESS to receive RSVP messages.
const RSVP_EMAIL = "dinhtri2005@gmail.com";
const EVENT_START = new Date("2026-12-27T08:30:00+07:00");
const $ = id => document.getElementById(id);

// Starry backdrop for the opening page
const stars = $("stars");
for (let i = 0; i < 46; i++) {
  const s = document.createElement("span");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--s:${1 + Math.random() * 2.5}px;--d:${2 + Math.random() * 4}s;animation-delay:${-Math.random() * 5}s`;
  stars.appendChild(s);
}

// Open the invitation (click anywhere, Enter or Space)
const opening = $("opening"), envelope = $("envelope"), mainContent = $("mainContent"), openButton = $("openButton");
let opened = false;
function openInvitation() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.textContent = "Opening...";
  setTimeout(() => { opening.style.transition = "opacity .8s ease, transform .8s ease"; opening.style.opacity = "0"; opening.style.transform = "scale(1.04)"; }, 1500);
  setTimeout(() => { opening.style.display = "none"; mainContent.classList.remove("hidden"); window.scrollTo(0, 0); }, 2300);
}
opening.addEventListener("click", openInvitation);
opening.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvitation(); }
});

// Mobile menu
const navLinks = $("navLinks"), menuToggle = $("menuToggle");
menuToggle.addEventListener("click", () => {
  const show = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", show);
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("show")));

// Calendar: December 2026, 27th circled
(function buildCalendar() {
  const first = new Date(2026, 11, 1).getDay(); // 0 = Sunday
  let html = '<h3>December 2026</h3><div class="cal-grid">';
  ["S", "M", "T", "W", "T", "F", "S"].forEach(d => html += `<span class="dow">${d}</span>`);
  for (let i = 0; i < first; i++) html += "<span></span>";
  for (let d = 1; d <= 31; d++) html += d === 27 ? `<span class="on">${d}</span>` : `<span>${d}</span>`;
  $("cal").innerHTML = html + "</div>";
})();

// Countdown
function tick() {
  const diff = EVENT_START - new Date();
  if (diff <= 0) {
    $("countdown").classList.add("hidden");
    $("cdNote").textContent = diff > -4 * 3600e3 ? "Today's the day. See you there!" : "Thank you for celebrating with me.";
    return;
  }
  $("cdD").textContent = Math.floor(diff / 864e5);
  $("cdH").textContent = Math.floor(diff / 36e5) % 24;
  $("cdM").textContent = Math.floor(diff / 6e4) % 60;
}
tick();
setInterval(tick, 30000);

// Add to calendar (.ics download)
$("icsButton").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Graduation Invitation//EN", "BEGIN:VEVENT",
    "UID:graduation-2026-12-27@dinhthanhtri",
    "DTSTAMP:20261201T000000Z",
    "DTSTART;TZID=Asia/Ho_Chi_Minh:20261227T083000",
    "DTEND;TZID=Asia/Ho_Chi_Minh:20261227T103000",
    "SUMMARY:Trí's Graduation Celebration",
    "LOCATION:University of Transport Ho Chi Minh City\\, 02 Võ Oanh\\, Thạnh Mỹ Tây",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "graduation-celebration.ics";
  a.click();
  URL.revokeObjectURL(a.href);
});

// RSVP via the visitor's email app
$("rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const subject = encodeURIComponent("Graduation RSVP - " + d.get("name"));
  const body = encodeURIComponent(`Name: ${d.get("name")}\nAttendance: ${d.get("attendance")}\nMessage: ${d.get("message") || "(No message)"}`);
  window.location.href = `mailto:${RSVP_EMAIL}?subject=${subject}&body=${body}`;
  $("thanks").classList.remove("hidden");
});
