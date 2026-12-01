
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#projectGrid [data-category]");
  if (!buttons.length || !cards.length) return;
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach(item => item.classList.toggle("active", item === button));
      cards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) {
          card.classList.remove("visible");
          requestAnimationFrame(() => card.classList.add("visible"));
        }
      });
    });
  });
});
