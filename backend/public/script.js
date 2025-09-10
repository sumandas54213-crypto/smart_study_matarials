document.addEventListener("DOMContentLoaded", () => {
  const materialForm = document.getElementById("materialForm");
  const message = document.getElementById("message");

  materialForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;

    try {
      const response = await fetch("/api/students/get-materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subject })
      });
      const data = await response.json();
      message.innerText = data.message;
    } catch (err) {
      message.innerText = "Error fetching materials.";
    }
  });
});
