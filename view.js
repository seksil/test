/**
 * Public View CV Application
 * Read-only display with localStorage data
 */

// ============================================
// Data Loading & Initialization
// ============================================

const defaultData = {
    profile: {
        name: 'ชื่อ-นามสกุล',
        title: 'ตำแหน่งทางวิชาการ',
        imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=professor'
    },
    contact: {
        email: 'email@example.com',
        phone: '0XX-XXX-XXXX',
        address: 'ที่อยู่',
        linkedin: 'linkedin.com/in/username'
    },
    about: 'เขียนประวัติโดยย่อ อธิบายถึงคุณวุฒิ ความเชี่ยวชาญ และผลงานทางวิชาการของคุณ...',
    experiences: [],
    educations: [],
    skills: [],
    languages: [],
    certificates: []
};

let cvData = {};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderAll();
});

function loadData() {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        cvData = JSON.parse(savedData);
    } else {
        cvData = JSON.parse(JSON.stringify(defaultData));
    }
}

// ============================================
// Render Functions (Read-only)
// ============================================

function renderAll() {
    renderProfile();
    renderContact();
    renderAbout();
    renderExperiences();
    renderEducations();
    renderSkills();
    renderLanguages();
    renderCertificates();
}

function renderProfile() {
    document.getElementById('profileName').textContent = cvData.profile.name;
    document.getElementById('profileTitle').textContent = cvData.profile.title;
    document.getElementById('profileImage').src = cvData.profile.imageUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=professor';
}

function renderContact() {
    document.getElementById('contactEmail').textContent = cvData.contact.email;
    document.getElementById('contactPhone').textContent = cvData.contact.phone;
    document.getElementById('contactAddress').textContent = cvData.contact.address;
    document.getElementById('contactLinkedin').textContent = cvData.contact.linkedin;
}

function renderAbout() {
    document.getElementById('aboutText').textContent = cvData.about;
}

function renderExperiences() {
    const container = document.getElementById('experienceList');

    if (cvData.experiences.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-chalkboard-teacher"></i>
                <p>ยังไม่มีข้อมูลประสบการณ์การสอน</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.experiences.map(exp => `
        <div class="timeline-item">
            <div class="timeline-header">
                <div>
                    <h4 class="timeline-title">${escapeHtml(exp.jobTitle)}</h4>
                    <p class="timeline-company">${escapeHtml(exp.company)}</p>
                </div>
                <span class="timeline-date">${formatDateRange(exp.startDate, exp.endDate)}</span>
            </div>
            ${exp.description ? `<p class="timeline-description">${escapeHtml(exp.description)}</p>` : ''}
        </div>
    `).join('');
}

function renderEducations() {
    const container = document.getElementById('educationList');

    if (cvData.educations.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-graduation-cap"></i>
                <p>ยังไม่มีข้อมูลการศึกษา</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.educations.map(edu => `
        <div class="timeline-item">
            <div class="timeline-header">
                <div>
                    <h4 class="timeline-title">${escapeHtml(edu.degree)}</h4>
                    <p class="timeline-school">${escapeHtml(edu.school)}</p>
                </div>
                <span class="timeline-date">${edu.startYear} - ${edu.endYear || 'ปัจจุบัน'}</span>
            </div>
            ${edu.gpa ? `<p class="timeline-gpa">GPA: ${escapeHtml(edu.gpa)}</p>` : ''}
        </div>
    `).join('');
}

function renderSkills() {
    const container = document.getElementById('skillsList');

    if (cvData.skills.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-code"></i>
                <p>ยังไม่มีข้อมูลทักษะ</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.skills.map(skill => `
        <div class="skill-item">
            <div class="skill-name">
                <span>${escapeHtml(skill.name)}</span>
                <span class="skill-level">${skill.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.level}%"></div>
            </div>
        </div>
    `).join('');
}

function renderLanguages() {
    const container = document.getElementById('languagesList');

    if (cvData.languages.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-language"></i>
                <p>ยังไม่มีข้อมูลภาษา</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.languages.map(lang => `
        <div class="language-item">
            <div class="language-name">
                <span>${escapeHtml(lang.name)}</span>
                <span class="language-level">${escapeHtml(lang.level)}</span>
            </div>
        </div>
    `).join('');
}

function renderCertificates() {
    const container = document.getElementById('certificatesList');

    if (cvData.certificates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book"></i>
                <p>ยังไม่มีข้อมูลผลงานวิจัย/วิชาการ</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.certificates.map(cert => `
        <div class="certificate-card">
            <div class="certificate-icon">
                <i class="fas fa-award"></i>
            </div>
            <h4 class="certificate-name">${escapeHtml(cert.name)}</h4>
            <p class="certificate-issuer">${escapeHtml(cert.issuer)}</p>
            <p class="certificate-year">${cert.year}</p>
        </div>
    `).join('');
}

// ============================================
// Utility Functions
// ============================================

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDateRange(startDate, endDate) {
    const formatMonth = (dateStr) => {
        if (!dateStr) return '';
        const [year, month] = dateStr.split('-');
        const monthNames = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
            'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        return `${monthNames[parseInt(month) - 1]} ${year}`;
    };

    const start = formatMonth(startDate);
    const end = endDate ? formatMonth(endDate) : 'ปัจจุบัน';

    return `${start} - ${end}`;
}
