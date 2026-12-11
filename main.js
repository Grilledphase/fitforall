const button = document.getElementById("btn");
const menu = document.getElementById("menu");

if (button && menu) {
  button.addEventListener("click", () => {
    const open = menu.classList.toggle("active");
    button.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
      button.setAttribute("aria-expanded", "false");
    });
  });
}
