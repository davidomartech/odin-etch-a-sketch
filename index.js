function loadGrid(size = 16) {
  const gridContainerElement = document.querySelector(".grid-container");
  for (let i = 0; i < size; ++i) {
    for (let j = 0; j < size; ++j) {
      const gridItemElement = document.createElement("div");
      gridItemElement.classList.add("grid-item");
      gridContainerElement.append(gridItemElement);
    }
  }
}

loadGrid();
