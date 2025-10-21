// Typing effect
const text = "I'm a Web Developer";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.querySelector(".typing-text").textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
window.onload = typeEffect;

// Show section when clicked
function showSection(sectionId) {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(sectionId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Resume file upload display
const fileInput = document.getElementById('resumeUpload');
fileInput?.addEventListener('change', function() {
  const fileNameDisplay = document.createElement('p');
  fileNameDisplay.textContent = `Uploaded: ${this.files[0].name}`;
  this.parentNode.appendChild(fileNameDisplay);
});
