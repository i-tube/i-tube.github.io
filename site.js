const viewer = document.querySelector("dialog");
const photo = viewer.querySelector("img");
for (const link of document.querySelectorAll(".gallery a")) {
  link.onclick = (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    viewer.showModal();
  };
}
viewer.onclick = () => viewer.close();
const copy = document.querySelector("#copy");
const choices = document.querySelectorAll("[data-id]");
for (const choice of choices) {
  choice.onclick = () => {
    for (const other of choices) {
      other.setAttribute("aria-pressed", other === choice);
      document.getElementById(other.dataset.id).hidden = other !== choice;
    }
    copy.textContent = "Copy";
  };
}
let timer;
copy.onclick = async () => {
  const block = document.querySelector("pre:not([hidden])");
  try {
    await navigator.clipboard.writeText(block.textContent);
    copy.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(block);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = "Selected";
  }
  clearTimeout(timer);
  timer = setTimeout(() => (copy.textContent = "Copy"), 2000);
};
