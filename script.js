document.addEventListener("DOMContentLoaded", () => {
  const search = document.querySelector("#search");
  const agency = document.querySelector("#agency");
  const status = document.querySelector("#status");
  const cards = [...document.querySelectorAll(".mission-card")];
  const empty = document.querySelector("#empty");
  function applyFilters() {
    const q = (search?.value || "").trim().toLowerCase();
    const a = (agency?.value || "").toLowerCase();
    const s = (status?.value || "").toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const match = card.dataset.name.includes(q) &&
        (!a || card.dataset.agency.includes(a)) &&
        (!s || card.dataset.status.includes(s));
      card.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }
  [search, agency, status].forEach(el => el?.addEventListener("input", applyFilters));
});
