document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const clearBtn = document.getElementById("clearBtn");
    const outputArea = document.getElementById("outputArea");
    const outputDetails = document.getElementById("outputDetails");
    const outputAverage = document.getElementById("outputAverage");

    // Input fields
    const inputs = {
        firstName: document.getElementById("firstName"),
        lastName: document.getElementById("lastName"),
        email: document.getElementById("email"),
        phone: document.getElementById("phone"),
        address: document.getElementById("address"),
        rating1: document.getElementById("rating1"),
        rating2: document.getElementById("rating2"),
        rating3: document.getElementById("rating3")
    };

    // Error message elements
    const errors = {
        firstName: document.getElementById("err-firstName"),
        lastName: document.getElementById("err-lastName"),
        email: document.getElementById("err-email"),
        phone: document.getElementById("err-phone"),
        address: document.getElementById("err-address"),
        rating1: document.getElementById("err-rating1"),
        rating2: document.getElementById("err-rating2"),
        rating3: document.getElementById("err-rating3")
    };

    // Validation Function
    function validateField(name, value) {
        let isValid = true;
        errors[name].textContent = "";
        inputs[name].style.borderColor = "#ced4da"; // reset border

        if (value.trim() === "") {
            errors[name].textContent = "This field is required.";
            isValid = false;
        } else {
            if (name === "firstName" || name === "lastName") {
                if (!/^[A-Za-z]+$/.test(value)) {
                    errors[name].textContent = "Only letters are allowed.";
                    isValid = false;
                }
            }
            if (name === "email") {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    errors[name].textContent = "Invalid email format.";
                    isValid = false;
                }
            }
            if (name.includes("rating")) {
                const num = parseInt(value);
                if (isNaN(num) || num < 1 || num > 10) {
                    errors[name].textContent = "Value must be between 1 and 10.";
                    isValid = false;
                }
            }
        }

        if (!isValid) {
            inputs[name].style.borderColor = "red";
        }
        return isValid;
    }

    // Real-time validation and Enable/Disable submit button
    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener("input", function () {
            let allValid = true;
            Object.keys(inputs).forEach(k => {
                if (!validateField(k, inputs[k].value)) {
                    allValid = false;
                }
            });
            submitBtn.disabled = !allValid;
        });
    });

    // Phone number formatting (Lithuanian format: +370 6xx xxxxx)
    inputs.phone.addEventListener("input", function (e) {
        let digits = e.target.value.replace(/\D/g, ''); // Keep only digits
        if (digits.startsWith('370')) {
            digits = digits.substring(3);
        }
        let formatted = '+370 ';
        if (digits.length > 0) formatted += digits.substring(0, 1);
        if (digits.length > 1) formatted += digits.substring(1, 3) + ' ';
        if (digits.length > 3) formatted += digits.substring(3, 8);
        
        e.target.value = formatted.trim();
    });

    // Submit Event
    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent page reload

        const formData = {};
        Object.keys(inputs).forEach(key => {
            formData[key] = inputs[key].value;
        });

        console.log("Submitted Data:", formData); // Output to console

        // Calculate average
        const avg = (parseInt(formData.rating1) + parseInt(formData.rating2) + parseInt(formData.rating3)) / 3;
        
        // Display on website
        outputArea.style.display = "block";
        outputDetails.innerHTML = `
            First name: ${formData.firstName}<br>
            Last name: ${formData.lastName}<br>
            Email: ${formData.email}<br>
            Phone number: ${formData.phone}<br>
            Address: ${formData.address}
        `;
        outputAverage.textContent = `${formData.firstName} ${formData.lastName}: ${avg.toFixed(2)}`;
    });

    // Clear Button Event
    clearBtn.addEventListener("click", function () {
        form.reset();
        outputArea.style.display = "none";
        submitBtn.disabled = true;
        Object.keys(errors).forEach(key => {
            errors[key].textContent = "";
            inputs[key].style.borderColor = "#ced4da";
        });
    });
});


/* =========================================
   LW12: Interactive Skill Kanban Board
   ========================================= */

let skills = [
    { id: 1, name: "HTML Structure", status: "Planned", xp: 30 },
    { id: 2, name: "CSS Layout", status: "Planned", xp: 40 },
    { id: 3, name: "JavaScript Basics", status: "In Progress", xp: 50 },
    { id: 4, name: "Responsive Design", status: "In Progress", xp: 35 },
    { id: 5, name: "DOM Manipulation", status: "Completed", xp: 60 },
    { id: 6, name: "Form Validation", status: "Completed", xp: 45 },
    { id: 7, name: "Git Basics", status: "Completed", xp: 40 },
    { id: 8, name: "UI/UX Principles", status: "Planned", xp: 50 }
];

if (localStorage.getItem("skillsData")) {
    skills = JSON.parse(localStorage.getItem("skillsData"));
}

function renderSkills() {
    const plannedList = document.getElementById("planned-list");
    const inprogressList = document.getElementById("inprogress-list");
    const completedList = document.getElementById("completed-list");

    if (!plannedList || !inprogressList || !completedList) return;

    plannedList.innerHTML = "";
    inprogressList.innerHTML = "";
    completedList.innerHTML = "";

    skills.forEach(skill => {
        const cardHTML = `
            <div class="skill-card">
                <h6>${skill.name}</h6>
                <p class="status">${skill.status}</p>
                <p class="xp">${skill.xp} XP</p>
                <select class="form-select form-select-sm mt-2 status-dropdown" data-id="${skill.id}">
                    <option value="Planned" ${skill.status === 'Planned' ? 'selected' : ''}>Planned</option>
                    <option value="In Progress" ${skill.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Completed" ${skill.status === 'Completed' ? 'selected' : ''}>Completed</option>
                </select>
            </div>
        `;

        if (skill.status === "Planned") plannedList.innerHTML += cardHTML;
        else if (skill.status === "In Progress") inprogressList.innerHTML += cardHTML;
        else if (skill.status === "Completed") completedList.innerHTML += cardHTML;
    });

    document.querySelectorAll('.status-dropdown').forEach(dropdown => {
        dropdown.addEventListener('change', function () {
            const skillId = parseInt(this.getAttribute('data-id'));
            const newStatus = this.value;
            changeStatus(skillId, newStatus);
        });
    });

    updateProgress();
}

function changeStatus(id, newStatus) {
    const skill = skills.find(s => s.id === id);
    if (skill) {
        skill.status = newStatus;
        localStorage.setItem("skillsData", JSON.stringify(skills));
        renderSkills();
    }
}

function updateProgress() {
    let totalXP = 0;
    skills.forEach(skill => {
        if (skill.status === "Completed") totalXP += skill.xp;
    });

    let level, rank;
    if (totalXP <= 49) { level = 1; rank = "Beginner"; }
    else if (totalXP <= 149) { level = 2; rank = "Trainee"; }
    else if (totalXP <= 299) { level = 3; rank = "Specialist"; }
    else { level = 4; rank = "Professional"; }

    // Update UI text
    const infoSpans = document.querySelectorAll('.custom-card .col-md-8 span');
    if(infoSpans.length >= 3) {
        infoSpans[0].innerHTML = `<strong>Total XP:</strong> ${totalXP} XP`;
        infoSpans[1].innerHTML = `<strong>Level:</strong> ${level}`;
        infoSpans[2].innerHTML = `<strong>Rank:</strong> ${rank}`;
    }

    let progressPercent = 0;
    if (level === 1) progressPercent = (totalXP / 50) * 100;
    else if (level === 2) progressPercent = ((totalXP - 50) / 100) * 100;
    else if (level === 3) progressPercent = ((totalXP - 150) / 150) * 100;
    else if (level === 4) progressPercent = 100;

    const progressBar = document.querySelector('.progress-bar');
    if(progressBar) {
        progressBar.style.width = `${progressPercent}%`;
        progressBar.textContent = `${Math.round(progressPercent)}% (${totalXP} XP)`;
    }

    const totalSkills = skills.length;
    const completedSkills = skills.filter(s => s.status === "Completed").length;
    const completionRate = Math.round((completedSkills / totalSkills) * 100);

    const statsPs = document.querySelectorAll('.stats-box p');
    if(statsPs.length >= 3) {
        statsPs[0].innerHTML = `<strong>Total Skills:</strong> ${totalSkills}`;
        statsPs[1].innerHTML = `<strong>Completed:</strong> ${completedSkills}`;
        statsPs[2].innerHTML = `<strong>Completion Rate:</strong> ${completionRate}%`;
    }
}

if (document.getElementById("skills")) {
    renderSkills();
}