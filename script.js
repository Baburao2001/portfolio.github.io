// ===== Toggle Mobile Menu =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// ===== Show Skill on Hover =====
function showSkill(skillName, percentage) {
  const outputDiv = document.getElementById(`skill-output-${skillName.replace(/\s/g, '')}`);
  if (outputDiv) {
    outputDiv.innerHTML = `
      <div class="tooltip">
        ${skillName}: ${percentage}%
      </div>
    `;
  }
}

function clearSkill(skillName) {
  const outputDiv = document.getElementById(`skill-output-${skillName.replace(/\s/g, '')}`);
  if (outputDiv) {
    outputDiv.innerHTML = '';
  }
}


