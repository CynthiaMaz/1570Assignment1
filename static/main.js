// Manages the naviagtion menu in the header, on click check...
//      If menu is hidden -> show it    If menu is visible -> hide it
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("show");
}

/* inverts the colors */
function invert(){
  var textElements = document.getElementsByTagName("p");
  for (let i = 0; i < textElements.length;i++) {
      textElements[i].classList.toggle("pink");
    }
}
/* listener for surprise button */
const button = document.getElementById("pink");
button.addEventListener('click', invert);