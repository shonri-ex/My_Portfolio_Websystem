// Highlight the button of the current page
const current = location.pathname.split("/").pop().replace(".html", "") || "index";
document.querySelectorAll("nav a").forEach(link => {
  if (link.getAttribute("href").replace(".html", "") === current) link.classList.add("active");
});

// Show the current year
document.getElementById("year").textContent = new Date().getFullYear();

// Copy email or phone number
document.querySelectorAll(".copy").forEach(button => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Select and copy it above";
    }
    setTimeout(() => (button.textContent = label), 2000);
  });
});

// Cards appear as you scroll to them
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((entry, i) => {
    setTimeout(() => entry.target.classList.remove("hidden"), i * 150);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".card").forEach(card => {
  card.classList.add("hidden");
  observer.observe(card);
});
