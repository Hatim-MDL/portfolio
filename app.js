document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn");
  if (btn) btn.addEventListener("click", sendEmail);
});

function sendEmail() {
  const data = {
    to_email: "hatim.model.md@gmail.com",
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    subject: document.getElementById("subject").value || "support",
    message: `nama: ${document.getElementById("name").value}\nEmail Address: ${document.getElementById("email").value}\nSubject: ${document.getElementById("subject").value}\nMessage: ${document.getElementById("message").value}`
  };

  emailjs.send("service_71izyf9", "template_9wawgsq", data)
    .then((response) => {
      alert("Email sent successfully!");
    })
    .catch((error) => {
      alert("Failed to send email. Please try again later. Error: " + error);
    });
}
