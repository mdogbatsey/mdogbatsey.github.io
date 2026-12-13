// lightbox.js — click-to-enlarge for research figures (native <dialog>: focus trap + Esc built in)
(function () {
  const dialog = document.querySelector(".lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const img = dialog.querySelector(".lightbox-img");
  const caption = dialog.querySelector(".lightbox-caption");
  const closeBtn = dialog.querySelector(".lightbox-close");
  let opener = null;

  document.querySelectorAll(".figure-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      const source = btn.querySelector("img");
      const figcap = btn.closest("figure")?.querySelector("figcaption");

      img.src = source.currentSrc || source.src;
      img.alt = source.alt;
      caption.innerHTML = "";
      if (figcap) {
        const copy = figcap.cloneNode(true);
        copy.querySelectorAll("a").forEach((a) => a.remove());
        caption.append(...copy.childNodes);
      }

      opener = btn;
      dialog.showModal();
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", () => dialog.close());

  // Click on the dimmed backdrop (outside the dialog box) closes it
  dialog.addEventListener("click", (e) => {
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });

  dialog.addEventListener("close", () => {
    img.removeAttribute("src");
    if (opener) opener.focus();
  });
})();
