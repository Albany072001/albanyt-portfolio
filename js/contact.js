
const contactForm = document.getElementById("contact-form"); // Get the contact form element//
const inquiryTopics = [...contactForm.querySelectorAll('[name="topic"]')]; // Get all inquiry topic checkboxes //
const fields = [...contactForm.querySelectorAll('input[required]:not([type="radio"]), textarea[required]')]; // Get all required input and textarea fields, excluding radio buttons //
const messageField = document.getElementById("message"); // Get the message textarea field //
const characterCount = document.getElementById("character-count"); // Get the character count display element //
const formResponse = document.getElementById("form-response"); // Get the form response display element //

const requiredMessages = { // Define required field validation messages //
  name: "Please enter your name.",
  email: "Please enter your email address.",
  message: "Please provide your role or project details."
};

// Display or clear validation errors
function setError(fields, errorId, message = "") { // Set error message and update aria-invalid attributes //
  document.getElementById(errorId).textContent = message;

  fields.forEach((field) => { // Update aria-invalid attribute based on validation result //
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  });

  return !message;
}

// Validate required fields
function validateField(field) { // Validate individual required field based on its value and constraints //
  let error = "";

  if (!field.value.trim()) { // Check if the field is empty or contains only whitespace //
    error = requiredMessages[field.id] || "Please complete this field.";
  } else if (field.validity.typeMismatch) {
    error = "Please enter a valid email address.";
  } else if (field.maxLength >= 0 && field.value.length > field.maxLength) {
    error = `Please limit your message to ${field.maxLength} characters.`;
  }

  return setError([field], `${field.id}-error`, error);
}

// Validate inquiry topic
function validateTopic() { // Validate that at least one inquiry topic checkbox is selected //
  const valid = inquiryTopics.some((topic) => topic.checked);

  inquiryTopics.forEach((topic) => {
    if (valid) topic.removeAttribute("aria-describedby");
    else topic.setAttribute("aria-describedby", "topic-error");
  });

  return setError(
    inquiryTopics,
    "topic-error",
    valid ? "" : "Please select an inquiry topic."
  );
}

// Update character counter
function updateCharacterCount() { // Update the character count display based on the current length of the message field //
  characterCount.textContent = `${messageField.value.length} chars`;
}

// Clear form feedback
function clearResponse() { // Clear the form response message and reset its class name //
  formResponse.textContent = "";
  formResponse.className = "form-response";
}

// Handle form submission
function handleFormSubmit(event) { // Handle the form submission event, validate fields, and display feedback //
  event.preventDefault();
  clearResponse();

  const valid = [
    validateTopic(),
    ...fields.map(validateField)
  ].every(Boolean);

  if (!valid) {
    formResponse.textContent = "Please correct the highlighted fields.";
    formResponse.classList.add("error");
    contactForm.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  formResponse.classList.add("success");

  formResponse.innerHTML = `
    <h3>Validation Successful!</h3>
    <p>Thank you for completing the contact form.
      All required fields have been successfully validated.</p>
    <p>NOTE-1: This form is a demonstration of my front-end development
      and JavaScript validation skills. No information has been transmitted.</p>
    <p>NOTE-2: For employment opportunities, project inquiries,
      or collaborations, please contact me directly via email
      by clicking the 'Copy' button above.</p>
  `;

  // Reset form and character counter
  contactForm.reset();
  updateCharacterCount();
}

// Form event listeners
contactForm.addEventListener("submit", handleFormSubmit); // Add event listener for form submission //
contactForm.addEventListener("input", clearResponse); // Add event listener to clear form response on any input change //
messageField.addEventListener("input", updateCharacterCount); // Add event listener to update character count on message field input //

inquiryTopics.forEach((topic) => // Add event listener to validate inquiry topic on change //
  topic.addEventListener("change", validateTopic)
);

fields.forEach((field) => { // Add event listeners to validate each required field on blur and input events //
  field.addEventListener("blur", () => validateField(field));

  field.addEventListener("input", () => { // Validate field on input if it was previously marked as invalid //
    if (field.getAttribute("aria-invalid") === "true") {
      validateField(field);
    }
  });
});

// Copy email functionality
const copyEmailButton = document.getElementById("copy-email"); // Get the copy email button element //
const contactEmail = document.getElementById("contact-email"); // Get the contact email element //
const copyStatus = document.getElementById("copy-status"); // Get the copy status display element //

let copyTimer;

if (copyEmailButton && contactEmail && copyStatus) { // Check if all required elements exist before adding event listener //
  const originalContent = copyEmailButton.innerHTML;

  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contactEmail.textContent.trim());

      copyStatus.textContent = "Email address copied.";
      copyEmailButton.textContent = "Copied!";

      clearTimeout(copyTimer);

      copyTimer = setTimeout(() => {
        copyEmailButton.innerHTML = originalContent;
      }, 2000);
    } catch {
      copyStatus.textContent = "Unable to copy email address.";
    }
  });
}

// Initialize character counter
updateCharacterCount();
