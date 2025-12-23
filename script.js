const text = "Halo Saya Developer Website/Bot Dari Indonesia";
let index = 0;
const speed = 120;

function typing() {
  if(index < text.length) {
    document.getElementById("typing").textContent += text.charAt(index);
    index++;
    setTimeout(typing, speed);
  }
}
typing();