document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("booking-form");
  const successMessage = document.getElementById("successMessage");

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const patientType = document.getElementById("patientType");
  const date = document.getElementById("date");
  const time = document.getElementById("time");
  const serviceType = document.getElementById("serviceType");
  const contactPreference = document.getElementById("contactPreference");
  const consent = document.getElementById("consent");

  function clearErrors() {
    const errorSpans = document.querySelectorAll(".error");
    errorSpans.forEach(span => span.textContent = "");
  }

  function showError(id, message) {
    const span = document.getElementById(id);
    span.textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    successMessage.style.display = "none";

    let isValid = true;

    // Name
    if (fullName.value.trim() === "") {
      showError("fullNameError", "Please enter your full name.");
      isValid = false;
    }

    // Email
    const emailValue = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailValue === "") {
      showError("emailError", "Please enter your email.");
      isValid = false;
    } else if (!emailPattern.test(emailValue)) {
      showError("emailError", "Please enter a valid email address.");
      isValid = false;
    }

    // Phone
    const phoneDigits = phone.value.replace(/\D/g, "");
    if (phoneDigits.length < 8) {
      showError("phoneError", "Please enter a valid phone number (8+ digits).");
      isValid = false;
    }

    // Patient type
    if (patientType.value === "") {
      showError("patientTypeError", "Please select patient type.");
      isValid = false;
    }

    // Date
    if (date.value === "") {
      showError("dateError", "Please choose a date.");
      isValid = false;
    } else {
      const chosen = new Date(date.value);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (chosen < today) {
        showError("dateError", "The date cannot be in the past.");
        isValid = false;
      }
    }

    // Time
    if (time.value === "") {
      showError("timeError", "Please choose a time.");
      isValid = false;
    }

    // Service Type
    if (serviceType.value === "") {
      showError("serviceTypeError", "Please select a service.");
      isValid = false;
    }

    // Contact preference
    if (contactPreference.value === "") {
      showError("contactPreferenceError", "Please select a contact method.");
      isValid = false;
    }

    // Consent
    if (!consent.checked) {
      showError("consentError", "You must agree before submitting.");
      isValid = false;
    }

    // If valid
    if (isValid) {
      successMessage.style.display = "block";   // 显示成功提示
      form.reset();                             // 清空表单
      window.scrollTo({ top: 0, behavior: "smooth" }); // 页面自动滚上去显示成功提示
    }
  });
});
