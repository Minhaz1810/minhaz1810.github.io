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