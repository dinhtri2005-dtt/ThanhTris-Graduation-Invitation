// EDIT THIS EMAIL ADDRESS to receive RSVP messages.
const RSVP_EMAIL = "dinhtri2005@gmail.com";

const opening = document.getElementById("opening");
const envelope = document.getElementById("envelope");
const mainContent = document.getElementById("mainContent");
const openButton = document.getElementById("openButton");

let invitationOpened = false;
function openInvitation() {
  if (invitationOpened) return;
  invitationOpened = true;
  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.textContent = "YOUR INVITATION IS OPENING...";
  setTimeout(() => {
    opening.classList.add("closing");
    opening.style.transition = "opacity .9s ease, transform .9s ease";
    opening.style.opacity = "0";
    opening.style.transform = "scale(1.03)";
  }, 850);
  setTimeout(() => {
    opening.style.display = "none";
    mainContent.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 1700);
}

// The whole cover is interactive; the button remains as a clear visual cue.
opening.addEventListener("click", openInvitation);
opening.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("show");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => document.querySelector(".nav-links").classList.remove("show"));
});

document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name");
  const attendance = data.get("attendance");
  const message = data.get("message") || "(No message)";
  const subject = encodeURIComponent("Graduation RSVP - " + name);
  const body = encodeURIComponent(`Name: ${name}\nAttendance: ${attendance}\nMessage: ${message}`);
  if (!RSVP_EMAIL || RSVP_EMAIL === "your-email@example.com") {
    alert("Please update RSVP_EMAIL in script.js with your email address first.");
    return;
  }
  window.location.href = `mailto:${RSVP_EMAIL}?subject=${subject}&body=${body}`;
});