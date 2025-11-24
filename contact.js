const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const setStatus = (message, state = "idle") => {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.dataset.state = state;
};

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("Sending...", "pending");

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) throw new Error("Network response was not ok");

      contactForm.reset();
      setStatus(
        "Thanks for reaching out! We will get back to you shortly.",
        "success"
      );
    } catch (error) {
      setStatus(
        "Something went wrong. Please try again or email sales@fiberxtech.in directly.",
        "error"
      );
    }
  });
}

