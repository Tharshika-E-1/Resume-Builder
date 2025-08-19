class ResumeBuilder {
    constructor() {
        this.skills = [];
        this.education = [];
        this.experience = [];
        this.educationCounter = 0;
        this.experienceCounter = 0;
        
        this.initializeEventListeners();
        this.updateProgress();
    }

    initializeEventListeners() {
        // Form input listeners for real-time updates
        const formInputs = document.querySelectorAll('#resumeForm input, #resumeForm textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updatePreview();
                this.updateProgress();
            });
        });

        // Skills functionality
        document.getElementById('addSkillBtn').addEventListener('click', () => this.addSkill());
        document.getElementById('skillInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSkill();
            }
        });

        // Dynamic sections
        document.getElementById('addEducationBtn').addEventListener('click', () => this.addEducation());
        document.getElementById('addExperienceBtn').addEventListener('click', () => this.addExperience());

        // Form actions
        document.getElementById('clearFormBtn').addEventListener('click', () => this.clearForm());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadPDF());

        // Preview toggle
        document.getElementById('togglePreview').addEventListener('click', () => this.togglePreview());

        // Initialize with default education and experience
        this.addEducation();
        this.addExperience();
    }

    updatePreview() {
        this.updatePersonalInfo();
        this.updateSkillsPreview();
        this.updateEducationPreview();
        this.updateExperiencePreview();
        this.animatePreviewUpdate();
    }

    updatePersonalInfo() {
        const name = document.getElementById('fullName').value || 'Your Name';
        const email = document.getElementById('email').value || 'your.email@example.com';
        const phone = document.getElementById('phone').value || '+1 (555) 123-4567';
        const location = document.getElementById('location').value;
        const summary = document.getElementById('profileSummary').value || 'Your professional summary will appear here...';

        document.getElementById('previewName').textContent = name;
        document.getElementById('previewEmail').textContent = email;
        document.getElementById('previewPhone').textContent = phone;
        document.getElementById('previewSummary').textContent = summary;
        
        const locationContainer = document.getElementById('previewLocationContainer');
        const locationSpan = document.getElementById('previewLocation');
        
        if (location.trim()) {
            locationSpan.textContent = location;
            locationContainer.style.display = 'flex';
        } else {
            locationContainer.style.display = 'none';
        }
    }

    addSkill() {
        const skillInput = document.getElementById('skillInput');
        const skillText = skillInput.value.trim();
        
        if (skillText && !this.skills.includes(skillText)) {
            this.skills.push(skillText);
            this.renderSkills();
            this.updateSkillsPreview();
            skillInput.value = '';
            this.updateProgress();
        }
    }

    renderSkills() {
        const skillsList = document.getElementById('skillsList');
        skillsList.innerHTML = '';
        
        this.skills.forEach((skill, index) => {
            const skillTag = document.createElement('div');
            skillTag.className = 'skill-tag';
            skillTag.innerHTML = `
                ${skill}
                <button type="button" class="remove-skill" onclick="resumeBuilder.removeSkill(${index})">
                    <i class="fas fa-times"></i>
                </button>
            `;
            skillsList.appendChild(skillTag);
        });
    }

    removeSkill(index) {
        this.skills.splice(index, 1);
        this.renderSkills();
        this.updateSkillsPreview();
        this.updateProgress();
    }

    updateSkillsPreview() {
        const previewSkills = document.getElementById('previewSkills');
        const skillsSection = document.getElementById('skillsSection');
        
        if (this.skills.length > 0) {
            previewSkills.innerHTML = '';
            this.skills.forEach(skill => {
                const skillItem = document.createElement('div');
                skillItem.className = 'skill-item';
                skillItem.textContent = skill;
                previewSkills.appendChild(skillItem);
            });
            skillsSection.style.display = 'block';
        } else {
            skillsSection.style.display = 'none';
        }
    }

    addEducation() {
        const container = document.getElementById('educationContainer');
        const educationId = `education-${this.educationCounter++}`;
        
        const educationItem = document.createElement('div');
        educationItem.className = 'dynamic-item';
        educationItem.setAttribute('data-id', educationId);
        
        educationItem.innerHTML = `
            <button type="button" class="remove-item-btn" onclick="resumeBuilder.removeEducation('${educationId}')">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${educationId}-degree">Degree/Certification</label>
                    <input type="text" id="${educationId}-degree" placeholder="e.g., Bachelor of Science">
                </div>
                <div class="form-group">
                    <label for="${educationId}-school">School/Institution</label>
                    <input type="text" id="${educationId}-school" placeholder="e.g., University of Technology">
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${educationId}-startYear">Start Year</label>
                    <input type="number" id="${educationId}-startYear" min="1900" max="2030" placeholder="2020">
                </div>
                <div class="form-group">
                    <label for="${educationId}-endYear">End Year (or Expected)</label>
                    <input type="number" id="${educationId}-endYear" min="1900" max="2030" placeholder="2024">
                </div>
            </div>
            
            <div class="form-group">
                <label for="${educationId}-description">Description (Optional)</label>
                <textarea id="${educationId}-description" rows="3" placeholder="Relevant coursework, achievements, GPA, etc."></textarea>
            </div>
        `;
        
        container.appendChild(educationItem);
        
        // Add event listeners for real-time updates
        const inputs = educationItem.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateEducationPreview();
                this.updateProgress();
            });
        });
    }

    removeEducation(educationId) {
        const item = document.querySelector(`[data-id="${educationId}"]`);
        if (item) {
            item.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                item.remove();
                this.updateEducationPreview();
                this.updateProgress();
            }, 300);
        }
    }

    updateEducationPreview() {
        const previewEducation = document.getElementById('previewEducation');
        const educationSection = document.getElementById('educationSection');
        const educationItems = document.querySelectorAll('#educationContainer .dynamic-item');
        
        previewEducation.innerHTML = '';
        let hasEducation = false;
        
        educationItems.forEach(item => {
            const id = item.getAttribute('data-id');
            const degree = document.getElementById(`${id}-degree`)?.value;
            const school = document.getElementById(`${id}-school`)?.value;
            const startYear = document.getElementById(`${id}-startYear`)?.value;
            const endYear = document.getElementById(`${id}-endYear`)?.value;
            const description = document.getElementById(`${id}-description`)?.value;
            
            if (degree || school) {
                hasEducation = true;
                const educationDiv = document.createElement('div');
                educationDiv.className = 'education-item';
                
                let duration = '';
                if (startYear || endYear) {
                    duration = `${startYear || ''}${(startYear && endYear) ? ' - ' : ''}${endYear || ''}`;
                }
                
                educationDiv.innerHTML = `
                    ${degree ? `<h3>${degree}</h3>` : ''}
                    ${school ? `<div class="school">${school}</div>` : ''}
                    ${duration ? `<div class="duration">${duration}</div>` : ''}
                    ${description ? `<div class="description">${description}</div>` : ''}
                `;
                
                previewEducation.appendChild(educationDiv);
            }
        });
        
        educationSection.style.display = hasEducation ? 'block' : 'none';
    }

    addExperience() {
        const container = document.getElementById('experienceContainer');
        const experienceId = `experience-${this.experienceCounter++}`;
        
        const experienceItem = document.createElement('div');
        experienceItem.className = 'dynamic-item';
        experienceItem.setAttribute('data-id', experienceId);
        
        experienceItem.innerHTML = `
            <button type="button" class="remove-item-btn" onclick="resumeBuilder.removeExperience('${experienceId}')">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${experienceId}-position">Job Title/Position</label>
                    <input type="text" id="${experienceId}-position" placeholder="e.g., Software Developer">
                </div>
                <div class="form-group">
                    <label for="${experienceId}-company">Company</label>
                    <input type="text" id="${experienceId}-company" placeholder="e.g., Tech Solutions Inc.">
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${experienceId}-startDate">Start Date</label>
                    <input type="month" id="${experienceId}-startDate">
                </div>
                <div class="form-group">
                    <label for="${experienceId}-endDate">End Date</label>
                    <input type="month" id="${experienceId}-endDate" placeholder="Leave empty if current">
                </div>
            </div>
            
            <div class="form-group">
                <input type="checkbox" id="${experienceId}-current" style="width: auto; margin-right: 0.5rem;">
                <label for="${experienceId}-current" style="margin-bottom: 0;">Currently working here</label>
            </div>
            
            <div class="form-group">
                <label for="${experienceId}-description">Job Description</label>
                <textarea id="${experienceId}-description" rows="4" placeholder="Describe your responsibilities, achievements, and key contributions..."></textarea>
            </div>
        `;
        
        container.appendChild(experienceItem);
        
        // Add event listeners
        const inputs = experienceItem.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateExperiencePreview();
                this.updateProgress();
            });
        });

        // Handle current job checkbox
        const currentCheckbox = document.getElementById(`${experienceId}-current`);
        const endDateInput = document.getElementById(`${experienceId}-endDate`);
        
        currentCheckbox.addEventListener('change', () => {
            if (currentCheckbox.checked) {
                endDateInput.disabled = true;
                endDateInput.value = '';
            } else {
                endDateInput.disabled = false;
            }
            this.updateExperiencePreview();
        });
    }

    removeExperience(experienceId) {
        const item = document.querySelector(`[data-id="${experienceId}"]`);
        if (item) {
            item.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                item.remove();
                this.updateExperiencePreview();
                this.updateProgress();
            }, 300);
        }
    }

    updateExperiencePreview() {
        const previewExperience = document.getElementById('previewExperience');
        const experienceSection = document.getElementById('experienceSection');
        const experienceItems = document.querySelectorAll('#experienceContainer .dynamic-item');
        
        previewExperience.innerHTML = '';
        let hasExperience = false;
        
        experienceItems.forEach(item => {
            const id = item.getAttribute('data-id');
            const position = document.getElementById(`${id}-position`)?.value;
            const company = document.getElementById(`${id}-company`)?.value;
            const startDate = document.getElementById(`${id}-startDate`)?.value;
            const endDate = document.getElementById(`${id}-endDate`)?.value;
            const isCurrent = document.getElementById(`${id}-current`)?.checked;
            const description = document.getElementById(`${id}-description`)?.value;
            
            if (position || company) {
                hasExperience = true;
                const experienceDiv = document.createElement('div');
                experienceDiv.className = 'experience-item';
                
                let duration = '';
                if (startDate) {
                    const start = new Date(startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
                    const end = isCurrent ? 'Present' : (endDate ? new Date(endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : '');
                    duration = end ? `${start} - ${end}` : start;
                }
                
                experienceDiv.innerHTML = `
                    ${position ? `<h3>${position}</h3>` : ''}
                    ${company ? `<div class="company">${company}</div>` : ''}
                    ${duration ? `<div class="duration">${duration}</div>` : ''}
                    ${description ? `<div class="description">${description}</div>` : ''}
                `;
                
                previewExperience.appendChild(experienceDiv);
            }
        });
        
        experienceSection.style.display = hasExperience ? 'block' : 'none';
    }

    updateProgress() {
        const requiredFields = [
            'fullName', 'email', 'phone', 'profileSummary'
        ];
        
        let filledFields = 0;
        let totalFields = requiredFields.length;
        
        // Check required fields
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && field.value.trim()) {
                filledFields++;
            }
        });
        
        // Add skills to progress calculation
        if (this.skills.length > 0) {
            filledFields++;
        }
        totalFields++;
        
        // Check education fields
        const educationItems = document.querySelectorAll('#educationContainer .dynamic-item');
        const hasEducation = Array.from(educationItems).some(item => {
            const id = item.getAttribute('data-id');
            const degree = document.getElementById(`${id}-degree`)?.value;
            const school = document.getElementById(`${id}-school`)?.value;
            return degree || school;
        });
        if (hasEducation) {
            filledFields++;
        }
        totalFields++;
        
        // Check experience fields
        const experienceItems = document.querySelectorAll('#experienceContainer .dynamic-item');
        const hasExperience = Array.from(experienceItems).some(item => {
            const id = item.getAttribute('data-id');
            const position = document.getElementById(`${id}-position`)?.value;
            const company = document.getElementById(`${id}-company`)?.value;
            return position || company;
        });
        if (hasExperience) {
            filledFields++;
        }
        totalFields++;
        
        const progress = Math.min((filledFields / totalFields) * 100, 100);
        document.getElementById('progressBar').style.width = `${progress}%`;
    }

    animatePreviewUpdate() {
        const resumePreview = document.getElementById('resumePreview');
        resumePreview.style.transform = 'scale(0.98)';
        resumePreview.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            resumePreview.style.transform = 'scale(1)';
        }, 100);
    }

    clearForm() {
        if (confirm('Are you sure you want to clear all form data? This action cannot be undone.')) {
            // Clear basic inputs
            document.getElementById('resumeForm').reset();
            
            // Clear skills
            this.skills = [];
            this.renderSkills();
            
            // Clear dynamic sections
            document.getElementById('educationContainer').innerHTML = '';
            document.getElementById('experienceContainer').innerHTML = '';
            
            // Reset counters
            this.educationCounter = 0;
            this.experienceCounter = 0;
            
            // Add default sections
            this.addEducation();
            this.addExperience();
            
            // Update preview and progress
            this.updatePreview();
            this.updateProgress();
            
            // Show confirmation
            this.showNotification('Form cleared successfully!', 'info');
        }
    }

    togglePreview() {
        const previewContainer = document.querySelector('.preview-container');
        const toggleBtn = document.getElementById('togglePreview');
        const icon = toggleBtn.querySelector('i');
        
        if (previewContainer.style.display === 'none') {
            previewContainer.style.display = 'block';
            icon.className = 'fas fa-eye';
        } else {
            previewContainer.style.display = 'none';
            icon.className = 'fas fa-eye-slash';
        }
    }

    async downloadPDF() {
        const resumePreview = document.getElementById('resumePreview');
        const downloadBtn = document.getElementById('downloadBtn');
        
        // Show loading state
        downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
        downloadBtn.disabled = true;
        
        try {
            const opt = {
                margin: 0.5,
                filename: 'resume.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { 
                    scale: 2,
                    useCORS: true,
                    letterRendering: true
                },
                jsPDF: { 
                    unit: 'in', 
                    format: 'letter', 
                    orientation: 'portrait' 
                }
            };
            
            await html2pdf().set(opt).from(resumePreview).save();
            this.showNotification('Resume downloaded successfully!', 'success');
            
        } catch (error) {
            console.error('PDF generation failed:', error);
            this.showNotification('Failed to generate PDF. Please try again.', 'error');
        } finally {
            // Reset button state
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
            downloadBtn.disabled = false;
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        `;
        
        // Set background color based on type
        const colors = {
            success: 'linear-gradient(135deg, #48bb78, #38a169)',
            error: 'linear-gradient(135deg, #fc8181, #f56565)',
            info: 'linear-gradient(135deg, #4facfe, #00f2fe)'
        };
        
        notification.style.background = colors[type] || colors.info;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Add additional CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(style);

// Initialize the Resume Builder when the page loads
let resumeBuilder;
document.addEventListener('DOMContentLoaded', () => {
    resumeBuilder = new ResumeBuilder();
});