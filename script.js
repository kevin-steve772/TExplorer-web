const previewButtons = document.querySelectorAll(".preview-button");
const previewImage = document.querySelector("#preview-image");
const previewCaption = document.querySelector("#preview-caption");
const previewCount = document.querySelector("#preview-count");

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
