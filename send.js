// Address of the web app made from tools/requests.gs. If empty, requests open the visitor's email app instead.
const REQUESTS = "https://script.google.com/macros/s/AKfycbw1r9WFIZKx1InEOyb9_G3UJr9NmYMt7BIc80ovE9DIHiflgBQGegi97mojoD74cGdA8g/exec";
const SHOP = "splitviewfilms@gmail.com";

// Sends a form without leaving the page. `subject` and `lines` are used only when there is no web app yet.
async function sendRequest(form, note, thanks, subject, lines) {
  const button = form.querySelector("button"), was = button.textContent;
  if (!REQUESTS) {
    location.href = `mailto:${SHOP}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    note.textContent = `Your email app should open now. If it doesn't, write to ${SHOP}.`;
    return;
  }
  button.disabled = true; button.textContent = "Sending…";
  try {
    const r = await (await fetch(REQUESTS, { method: "POST", body: new URLSearchParams(new FormData(form)) })).json();
    if (!r.ok) throw r.why;
    const done = document.createElement("div");
    done.className = "done"; done.tabIndex = -1; done.innerHTML = thanks;
    form.replaceWith(done); done.focus();
  } catch (why) {
    note.textContent = why === "email" ? "Please check your email address." : `That didn't send. Try again, or write to ${SHOP}.`;
    note.classList.add("bad"); button.disabled = false; button.textContent = was;
  }
}
