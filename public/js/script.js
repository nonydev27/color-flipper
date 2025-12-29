var myBody = document.body;

function setColor(name) {
  const myBody = document.body;
  myBody.style.backgroundColor = name;
}

function randomColor() {
  const red = Math.round(Math.random() * 255);
  const green = Math.round(Math.random() * 255);
  const blue = Math.round(Math.random() * 255);

  const color = `rgb(${red}, ${green}, ${blue})`;
  myBody.style.backgroundColor = color;
}
