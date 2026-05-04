
const themeBtn = document.getElementById("themeBtn");
const toggleBtn = document.getElementById("toggleBtn");
const section = document.getElementById("cvSection");

let isGreenTheme = true; 

themeBtn.addEventListener("click", () => {
  if (isGreenTheme) {

    document.body.style.backgroundColor = "#ad2d40"; 
    themeBtn.style.backgroundColor = "#d32f2f";      
    toggleBtn.style.backgroundColor = "#d32f2f";
  } else {

    document.body.style.backgroundColor = "#35833bbb"; 
    themeBtn.style.backgroundColor = "#4caf50";      
    toggleBtn.style.backgroundColor = "#4caf50";
  }
  isGreenTheme = !isGreenTheme; 
});

let isVisible = true;
toggleBtn.addEventListener("click", () => {
  section.style.display = isVisible ? "none" : "block";
  isVisible = !isVisible;
});