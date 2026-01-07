/**
 * Professional CV Application
 * CRUD Operations with localStorage persistence
 */

// ============================================
// Data Structure & Initialization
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

// ============================================
// localStorage Operations
// ============================================

function loadData() {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        cvData = JSON.parse(savedData);
    } else {
        cvData = JSON.parse(JSON.stringify(defaultData));
        saveData();
    }
}

function saveData() {
    localStorage.setItem('cvData', JSON.stringify(cvData));
}

// ============================================
// Render Functions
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
    document.getElementById('profileImage').src = cvData.profile.imageUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=professional';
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
                <i class="fas fa-briefcase"></i>
                <p>ยังไม่มีข้อมูลประสบการณ์การสอน</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.experiences.map(exp => `
        <div class="timeline-item" data-id="${exp.id}">
            <div class="timeline-header">
                <div>
                    <h4 class="timeline-title">${escapeHtml(exp.jobTitle)}</h4>
                    <p class="timeline-company">${escapeHtml(exp.company)}</p>
                </div>
                <span class="timeline-date">${formatDateRange(exp.startDate, exp.endDate)}</span>
            </div>
            ${exp.description ? `<p class="timeline-description">${escapeHtml(exp.description)}</p>` : ''}
            <div class="timeline-actions">
                <button class="btn-icon btn-icon-edit" onclick="editExperience('${exp.id}')" title="แก้ไข">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="btn-icon btn-icon-delete" onclick="confirmDelete('experience', '${exp.id}', '${escapeHtml(exp.jobTitle)}')" title="ลบ">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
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
        <div class="timeline-item" data-id="${edu.id}">
            <div class="timeline-header">
                <div>
                    <h4 class="timeline-title">${escapeHtml(edu.degree)}</h4>
                    <p class="timeline-school">${escapeHtml(edu.school)}</p>
                </div>
                <span class="timeline-date">${edu.startYear} - ${edu.endYear || 'ปัจจุบัน'}</span>
            </div>
            ${edu.gpa ? `<p class="timeline-gpa">GPA: ${escapeHtml(edu.gpa)}</p>` : ''}
            <div class="timeline-actions">
                <button class="btn-icon btn-icon-edit" onclick="editEducation('${edu.id}')" title="แก้ไข">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="btn-icon btn-icon-delete" onclick="confirmDelete('education', '${edu.id}', '${escapeHtml(edu.degree)}')" title="ลบ">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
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
        <div class="skill-item" data-id="${skill.id}">
            <div class="skill-name">
                <span>${escapeHtml(skill.name)}</span>
                <span class="skill-level">${skill.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.level}%"></div>
            </div>
            <div class="item-actions">
                <button class="btn-icon btn-icon-edit" onclick="editSkill('${skill.id}')" title="แก้ไข">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="btn-icon btn-icon-delete" onclick="confirmDelete('skill', '${skill.id}', '${escapeHtml(skill.name)}')" title="ลบ">
                    <i class="fas fa-trash"></i>
                </button>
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
        <div class="language-item" data-id="${lang.id}">
            <div class="language-name">
                <span>${escapeHtml(lang.name)}</span>
                <span class="language-level">${escapeHtml(lang.level)}</span>
            </div>
            <div class="item-actions">
                <button class="btn-icon btn-icon-edit" onclick="editLanguage('${lang.id}')" title="แก้ไข">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="btn-icon btn-icon-delete" onclick="confirmDelete('language', '${lang.id}', '${escapeHtml(lang.name)}')" title="ลบ">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderCertificates() {
    const container = document.getElementById('certificatesList');

    if (cvData.certificates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-certificate"></i>
                <p>ยังไม่มีข้อมูลผลงานวิจัย/วิชาการ</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cvData.certificates.map(cert => `
        <div class="certificate-card" data-id="${cert.id}">
            <div class="certificate-icon">
                <i class="fas fa-award"></i>
            </div>
            <h4 class="certificate-name">${escapeHtml(cert.name)}</h4>
            <p class="certificate-issuer">${escapeHtml(cert.issuer)}</p>
            <p class="certificate-year">${cert.year}</p>
            <div class="certificate-actions">
                <button class="btn-icon btn-icon-edit" onclick="editCertificate('${cert.id}')" title="แก้ไข">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="btn-icon btn-icon-delete" onclick="confirmDelete('certificate', '${cert.id}', '${escapeHtml(cert.name)}')" title="ลบ">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ============================================
// Modal Management
// ============================================

function showModal(type, id = null) {
    const modalId = type + 'Modal';
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('modalOverlay');

    if (modal && overlay) {
        resetForm(type);
        overlay.classList.add('active');
        modal.classList.add('active');

        // Update modal title based on action
        const titleSpan = document.getElementById(type + 'ModalTitle');
        if (titleSpan) {
            const actionText = id ? 'แก้ไข' : 'เพิ่ม';
            const sectionNames = {
                experience: 'ประสบการณ์การสอน',
                education: 'การศึกษา',
                skill: 'ทักษะ',
                language: 'ภาษา',
                certificate: 'ผลงานวิจัย/วิชาการ'
            };
            titleSpan.textContent = actionText + (sectionNames[type] || '');
        }
    }
}

function hideModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.getElementById('modalOverlay').classList.remove('active');
}

function resetForm(type) {
    const form = document.getElementById(type + 'Form');
    if (form) {
        form.reset();
        const hiddenId = document.getElementById(type + 'Id');
        if (hiddenId) hiddenId.value = '';
    }
}

// ============================================
// Profile Operations
// ============================================

function editProfile() {
    showModal('profile');
    document.getElementById('inputName').value = cvData.profile.name;
    document.getElementById('inputTitle').value = cvData.profile.title;
    document.getElementById('inputImageUrl').value = cvData.profile.imageUrl || '';
}

function saveProfile(event) {
    event.preventDefault();

    cvData.profile.name = document.getElementById('inputName').value.trim();
    cvData.profile.title = document.getElementById('inputTitle').value.trim();
    cvData.profile.imageUrl = document.getElementById('inputImageUrl').value.trim() || 'https://api.dicebear.com/7.x/avataaars/svg?seed=professional';

    saveData();
    renderProfile();
    hideModal();
}

// ============================================
// Contact Operations
// ============================================

function editContact() {
    showModal('contact');
    document.getElementById('inputEmail').value = cvData.contact.email;
    document.getElementById('inputPhoneNum').value = cvData.contact.phone;
    document.getElementById('inputAddr').value = cvData.contact.address;
    document.getElementById('inputLinkedinUrl').value = cvData.contact.linkedin;
}

function saveContact(event) {
    event.preventDefault();

    cvData.contact.email = document.getElementById('inputEmail').value.trim();
    cvData.contact.phone = document.getElementById('inputPhoneNum').value.trim();
    cvData.contact.address = document.getElementById('inputAddr').value.trim();
    cvData.contact.linkedin = document.getElementById('inputLinkedinUrl').value.trim();

    saveData();
    renderContact();
    hideModal();
}

// ============================================
// About Operations
// ============================================

function editAbout() {
    showModal('about');
    document.getElementById('inputAbout').value = cvData.about;
}

function saveAbout(event) {
    event.preventDefault();

    cvData.about = document.getElementById('inputAbout').value.trim();

    saveData();
    renderAbout();
    hideModal();
}

// ============================================
// Experience Operations
// ============================================

function editExperience(id) {
    const exp = cvData.experiences.find(e => e.id === id);
    if (!exp) return;

    showModal('experience', id);
    document.getElementById('experienceId').value = exp.id;
    document.getElementById('inputJobTitle').value = exp.jobTitle;
    document.getElementById('inputCompany').value = exp.company;
    document.getElementById('inputExpStart').value = exp.startDate;
    document.getElementById('inputExpEnd').value = exp.endDate || '';
    document.getElementById('inputJobDesc').value = exp.description || '';
}

function saveExperience(event) {
    event.preventDefault();

    const id = document.getElementById('experienceId').value;
    const experienceData = {
        id: id || generateId(),
        jobTitle: document.getElementById('inputJobTitle').value.trim(),
        company: document.getElementById('inputCompany').value.trim(),
        startDate: document.getElementById('inputExpStart').value,
        endDate: document.getElementById('inputExpEnd').value || null,
        description: document.getElementById('inputJobDesc').value.trim()
    };

    if (id) {
        const index = cvData.experiences.findIndex(e => e.id === id);
        if (index !== -1) {
            cvData.experiences[index] = experienceData;
        }
    } else {
        cvData.experiences.unshift(experienceData);
    }

    // Sort by start date (newest first)
    cvData.experiences.sort((a, b) => b.startDate.localeCompare(a.startDate));

    saveData();
    renderExperiences();
    hideModal();
}

// ============================================
// Education Operations
// ============================================

function editEducation(id) {
    const edu = cvData.educations.find(e => e.id === id);
    if (!edu) return;

    showModal('education', id);
    document.getElementById('educationId').value = edu.id;
    document.getElementById('inputDegree').value = edu.degree;
    document.getElementById('inputSchool').value = edu.school;
    document.getElementById('inputEduStart').value = edu.startYear;
    document.getElementById('inputEduEnd').value = edu.endYear || '';
    document.getElementById('inputGPA').value = edu.gpa || '';
}

function saveEducation(event) {
    event.preventDefault();

    const id = document.getElementById('educationId').value;
    const educationData = {
        id: id || generateId(),
        degree: document.getElementById('inputDegree').value.trim(),
        school: document.getElementById('inputSchool').value.trim(),
        startYear: parseInt(document.getElementById('inputEduStart').value),
        endYear: document.getElementById('inputEduEnd').value ? parseInt(document.getElementById('inputEduEnd').value) : null,
        gpa: document.getElementById('inputGPA').value.trim() || null
    };

    if (id) {
        const index = cvData.educations.findIndex(e => e.id === id);
        if (index !== -1) {
            cvData.educations[index] = educationData;
        }
    } else {
        cvData.educations.unshift(educationData);
    }

    // Sort by start year (newest first)
    cvData.educations.sort((a, b) => b.startYear - a.startYear);

    saveData();
    renderEducations();
    hideModal();
}

// ============================================
// Skill Operations
// ============================================

function editSkill(id) {
    const skill = cvData.skills.find(s => s.id === id);
    if (!skill) return;

    showModal('skill', id);
    document.getElementById('skillId').value = skill.id;
    document.getElementById('inputSkillName').value = skill.name;
    document.getElementById('inputSkillLevel').value = skill.level;
}

function saveSkill(event) {
    event.preventDefault();

    const id = document.getElementById('skillId').value;
    const skillData = {
        id: id || generateId(),
        name: document.getElementById('inputSkillName').value.trim(),
        level: parseInt(document.getElementById('inputSkillLevel').value)
    };

    if (id) {
        const index = cvData.skills.findIndex(s => s.id === id);
        if (index !== -1) {
            cvData.skills[index] = skillData;
        }
    } else {
        cvData.skills.push(skillData);
    }

    // Sort by level (highest first)
    cvData.skills.sort((a, b) => b.level - a.level);

    saveData();
    renderSkills();
    hideModal();
}

// ============================================
// Language Operations
// ============================================

function editLanguage(id) {
    const lang = cvData.languages.find(l => l.id === id);
    if (!lang) return;

    showModal('language', id);
    document.getElementById('languageId').value = lang.id;
    document.getElementById('inputLangName').value = lang.name;
    document.getElementById('inputLangLevel').value = lang.level;
}

function saveLanguage(event) {
    event.preventDefault();

    const id = document.getElementById('languageId').value;
    const languageData = {
        id: id || generateId(),
        name: document.getElementById('inputLangName').value.trim(),
        level: document.getElementById('inputLangLevel').value
    };

    if (id) {
        const index = cvData.languages.findIndex(l => l.id === id);
        if (index !== -1) {
            cvData.languages[index] = languageData;
        }
    } else {
        cvData.languages.push(languageData);
    }

    saveData();
    renderLanguages();
    hideModal();
}

// ============================================
// Certificate Operations
// ============================================

function editCertificate(id) {
    const cert = cvData.certificates.find(c => c.id === id);
    if (!cert) return;

    showModal('certificate', id);
    document.getElementById('certificateId').value = cert.id;
    document.getElementById('inputCertName').value = cert.name;
    document.getElementById('inputCertIssuer').value = cert.issuer;
    document.getElementById('inputCertYear').value = cert.year;
}

function saveCertificate(event) {
    event.preventDefault();

    const id = document.getElementById('certificateId').value;
    const certificateData = {
        id: id || generateId(),
        name: document.getElementById('inputCertName').value.trim(),
        issuer: document.getElementById('inputCertIssuer').value.trim(),
        year: parseInt(document.getElementById('inputCertYear').value)
    };

    if (id) {
        const index = cvData.certificates.findIndex(c => c.id === id);
        if (index !== -1) {
            cvData.certificates[index] = certificateData;
        }
    } else {
        cvData.certificates.unshift(certificateData);
    }

    // Sort by year (newest first)
    cvData.certificates.sort((a, b) => b.year - a.year);

    saveData();
    renderCertificates();
    hideModal();
}

// ============================================
// Delete Operations
// ============================================

let pendingDelete = null;

function confirmDelete(type, id, name) {
    pendingDelete = { type, id };
    document.getElementById('deleteItemName').textContent = name;
    document.getElementById('confirmDeleteBtn').onclick = executeDelete;

    const modal = document.getElementById('deleteModal');
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('active');
    modal.classList.add('active');
}

function executeDelete() {
    if (!pendingDelete) return;

    const { type, id } = pendingDelete;

    switch (type) {
        case 'experience':
            cvData.experiences = cvData.experiences.filter(e => e.id !== id);
            renderExperiences();
            break;
        case 'education':
            cvData.educations = cvData.educations.filter(e => e.id !== id);
            renderEducations();
            break;
        case 'skill':
            cvData.skills = cvData.skills.filter(s => s.id !== id);
            renderSkills();
            break;
        case 'language':
            cvData.languages = cvData.languages.filter(l => l.id !== id);
            renderLanguages();
            break;
        case 'certificate':
            cvData.certificates = cvData.certificates.filter(c => c.id !== id);
            renderCertificates();
            break;
    }

    saveData();
    hideModal();
    pendingDelete = null;
}

// ============================================
// Utility Functions
// ============================================

function generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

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

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hideModal();
    }
});
