function loadGrid(size = 16) {
  gridItemSize = Math.round(960 / size);
  for (let i = 0; i < size; ++i) {
    for (let j = 0; j < size; ++j) {
      const gridItemElement = document.createElement("div");
      gridItemElement.classList.add("grid-item");
      gridItemElement.style.flex = `1 0 ${gridItemSize}px`;
      gridItemElement.style.height = `${gridItemSize}px`;
      gridContainerElement.append(gridItemElement);
    }
  }
}

const gridContainerElement = document.querySelector(".grid-container");
gridContainerElement.addEventListener("mouseover", (e) => {
  if (e.ctrlKey) return;
  if (e.target.style.backgroundColor === "") {
    e.target.style.backgroundColor = generateRandomRGB();
  }
});

const loadGridBtn = document.querySelector(".grid-load-btn");
loadGridBtn.addEventListener("click", (e) => {
  let gridSize = Number(prompt("enter grid size(max 100): "));
  if (gridSize < 1 || gridSize > 100) gridSize = 16;
  gridContainerElement.replaceChildren();
  loadGrid(gridSize);
});

//generates random CSS rgb string => rgb(123,123,123)
function generateRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r},${g},${b})`;
}

loadGrid();
