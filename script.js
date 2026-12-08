const phoneInput = document.getElementById("userPhone");

// Keep only digits and cap at 10 digits while typing or pasting
phoneInput.addEventListener("input", function () {
    const digitsOnly = this.value.replace(/\D/g, "").slice(0, 10);
    if (this.value !== digitsOnly) {
        this.value = digitsOnly;
    }
});

function validateForm() {
    const nameInput = document.getElementById("userName");
    const captchaInput = document.getElementById("captchaInput");
    const messageEl = document.getElementById("message");

    const name = nameInput.value.trim();
    const phone = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    phoneInput.value = phone;

    const captchaRaw = captchaInput.value.trim();
    const captcha = Number(captchaRaw);

    if (!name) {
        messageEl.style.color = "red";
        messageEl.textContent = "Please enter your full name.";
        nameInput.focus();
        return;
    }

    if (phone.length < 10) {
        messageEl.style.color = "red";
        messageEl.textContent = "Phone number must not be less than 10 digits.";
        phoneInput.focus();
        return;
    }

    if (captchaRaw === "" || Number.isNaN(captcha) || captcha !== 8) {
        messageEl.style.color = "red";
        messageEl.textContent = "Incorrect answer. Please try again.";
        captchaInput.focus();
        return;
    }

    messageEl.style.color = "green";
    messageEl.textContent = `Verified: ${name} (${phone}).`;
}