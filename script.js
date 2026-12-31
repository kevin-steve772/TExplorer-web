const previewButtons = document.querySelectorAll(".preview-button");
const previewImage = document.querySelector("#preview-image");
const previewCaption = document.querySelector("#preview-caption");
const previewCount = document.querySelector("#preview-count");
const customCursor = document.querySelector(".custom-cursor");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (customCursor && finePointer.matches) {
  document.body.classList.add("custom-cursor-enabled");

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") {
      customCursor.classList.remove("is-visible");
      return;
    }

    const target = event.target instanceof Element ? event.target : null;
    const isTextEntry = target?.closest('input, textarea, [contenteditable="true"]');
    const isInteractive = target?.closest('a, button, [role="button"]');

    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;
    customCursor.classList.toggle("is-visible", !isTextEntry);
    customCursor.classList.toggle("is-interactive", Boolean(isInteractive));
  });

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") customCursor.classList.add("is-pressed");
  });

  document.addEventListener("pointerup", () => {
    customCursor.classList.remove("is-pressed");
  });

  document.addEventListener("pointerleave", () => {
    customCursor.classList.remove("is-visible");
  });
}

previewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    previewButtons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    previewImage.src = button.dataset.image;
    previewImage.alt = button.dataset.alt;
    previewCaption.textContent = button.dataset.caption;
    previewCount.textContent = button.dataset.count;
  });
});
