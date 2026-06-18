// دوال مسؤولية واحدة لعرض الأقسام

function displayEducation() {
    const container = document.getElementById('education-content');
    if (!container) return;
    container.innerHTML = `
    <div class="info-item">
      <span class="info-icon"><i class="fas fa-graduation-cap"></i></span>
      <span class="info-text">${cv.education.degree}<br>${cv.education.major}</span>
    </div>
    <div class="info-item">
      <span class="info-icon"><i class="fas fa-university"></i></span>
      <span class="info-text">${cv.education.university}</span>
    </div>
  `;
}

function displayExperience() {
    const container = document.getElementById('experience-content');
    if (!container) return;
    container.innerHTML = `
    <div class="info-item">
      <span class="info-icon"><i class="fas fa-map-marker-alt"></i></span>
      <span class="info-text"><strong>العنوان :</strong> ${cv.experience.address}</span>
    </div>
  `;
}

function displayLanguages() {
    const container = document.getElementById('languages-content');
    if (!container) return;
    let html = '';
    cv.languages.forEach(lang => {
        html += `
      <div class="lang-row">
        <span class="lang-name">${lang.name}</span>
        <span class="lang-level">${lang.level}</span>
      </div>
    `;
    });
    container.innerHTML = html;
}

function displayExtraSkills() {
    const container = document.getElementById('extra-skills-content');
    if (!container) return;
    let html = '<ul class="skill-list">';
    cv.extraSkills.forEach(skill => {
        html += `<li><i class="fas fa-check-circle"></i> ${skill}</li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
}

function displayProjects() {
    const container = document.getElementById('projects-content');
    if (!container) return;
    let html = '';
    cv.projects.forEach(proj => {
        html += `
      <div class="project-card">
        <h5><i class="fas fa-store"></i> ${proj.name}</h5>
        <p><strong>${proj.type}</strong> (${proj.tech})</p>
        <div>
          ${proj.badges.map(b => `<span class="badge-tech">${b}</span>`).join('')}
        </div>
      </div>
    `;
    });
    container.innerHTML = html;
}

function displayCourses() {
    const container = document.getElementById('courses-content');
    if (!container) return;
    let items = '';
    cv.courses.list.forEach(course => {
        items += `<li><i class="fas fa-comments"></i> ${course}</li>`;
    });
    container.innerHTML = `
    <div class="course-card">
      <h5><i class="fas fa-chalkboard-user"></i> ${cv.courses.provider}</h5>
      <ul class="skill-list" style="list-style:none; padding-right:0;">
        ${items}
      </ul>
    </div>
  `;
}

function displayProblemSolving() {
    const container = document.getElementById('problem-solving-content');
    if (!container) return;
    let html = '<div class="d-flex flex-wrap gap-2">';
    cv.problemSolving.forEach(item => {
        html += `<span class="badge-tech"><i class="fas fa-code-branch"></i> ${item}</span>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

// دالة رئيسية لتجميع كل العروض
function renderCV() {
    displayEducation();
    displayExperience();
    displayLanguages();
    displayExtraSkills();
    displayProjects();
    displayCourses();
    displayProblemSolving();
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', renderCV);