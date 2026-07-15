document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");

  const fields = {
    firstName: {
      input: document.getElementById("firstName"),
      error: document.getElementById("firstNameError"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your first name";
        return "";
      },
    },
    lastName: {
      input: document.getElementById("lastName"),
      error: document.getElementById("lastNameError"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your last name";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your email";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) return "Invalid email format";
        return "";
      },
    },
    password: {
      input: document.getElementById("password"),
      error: document.getElementById("passwordError"),
      validate: (value) => {
        if (!value) return "Please enter a password";
        if (value.length < 6) return "Password must be at least 6 characters";
        return "";
      },
    },
    confirmPassword: {
      input: document.getElementById("confirmPassword"),
      error: document.getElementById("confirmPasswordError"),
      validate: (value) => {
        if (!value) return "Please confirm your password";
        if (value !== fields.password.input.value) return "Passwords do not match";
        return "";
      },
    },
  };

  function validateField(key) {
    const field = fields[key];
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", Boolean(message));
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("blur", () => validateField(key));
    fields[key].input.addEventListener("input", () => {
      if (fields[key].input.classList.contains("invalid")) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) isValid = false;
    });

    if (isValid) {
      alert("Registration successful!");
      form.reset();
    }
  });
});
