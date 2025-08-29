let selectedElement = null;

// Add draggable text
function addText() {
  const text = document.createElement("div");
  text.innerText = "Edit me";
  text.classList.add("draggable");
  text.style.top = "50px";
  text.style.left = "50px";
  text.style.fontSize = "20px";
  text.contentEditable = true;
  enableDrag(text);
  document.getElementById("canvas").appendChild(text);
  selectedElement = text;
}

// Add draggable shape
function addShape() {
  const shape = document.createElement("div");
  shape.classList.add("draggable", "shape");
  shape.style.top = "100px";
  shape.style.left = "100px";
  enableDrag(shape);
  document.getElementById("canvas").appendChild(shape);
  selectedElement = shape;
}

// Make elements draggable
function enableDrag(el) {
  el.onmousedown = function(e) {
    selectedElement = el;
    let shiftX = e.clientX - el.getBoundingClientRect().left;
    let shiftY = e.clientY - el.getBoundingClientRect().top;

    function moveAt(pageX, pageY) {
      el.style.left = pageX - shiftX + "px";
      el.style.top = pageY - shiftY + "px";
    }

    function onMouseMove(e) {
      moveAt(e.pageX, e.pageY);
    }

    document.addEventListener("mousemove", onMouseMove);

    el.onmouseup = function() {
      document.removeEventListener("mousemove", onMouseMove);
      el.onmouseup = null;
    };
  };

  el.ondragstart = () => false;
}

// Change background
function changeBackground(color) {
  document.getElementById("canvas").style.background = color;
}

// Update font size
function updateFontSize() {
  if (selectedElement && selectedElement.contentEditable === "true") {
    selectedElement.style.fontSize = document.getElementById("fontSize").value + "px";
  }
}

// Update font color
function updateFontColor() {
  if (selectedElement && selectedElement.contentEditable === "true") {
    selectedElement.style.color = document.getElementById("fontColor").value;
  }
}
