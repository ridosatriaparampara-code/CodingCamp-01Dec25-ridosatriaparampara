// Mengisi nama di teks "Hi Name" menggunakan JavaScript
function askUserName() {
  const nameSpan = document.getElementById("user-name");
  const inputName = prompt("Masukkan nama kamu:", nameSpan.textContent || "");

  if (inputName && inputName.trim().length > 0) {
    nameSpan.textContent = inputName.trim();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Minta nama pertama kali saat halaman dibuka
  askUserName();

  // Tombol untuk ganti nama sapaan
  const changeNameBtn = document.getElementById("change-name-btn");
  changeNameBtn.addEventListener("click", askUserName);

  // Form & validasi
  const form = document.getElementById("message-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // cegah reload

    // Ambil nilai input
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("message-input");

    // Ambil span error
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");
    const messageError = document.getElementById("message-error");

    // Reset error
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    // Validasi Name
    if (!nameInput.value.trim()) {
      nameError.textContent = "Name is required.";
      isValid = false;
    }

    // Validasi Email (sederhana)
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) {
      emailError.textContent = "Email is required.";
      isValid = false;
    } else if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Please enter a valid email.";
      isValid = false;
    }

    // Validasi Phone
    const phoneValue = phoneInput.value.trim();
    const phonePattern = /^[0-9]{8,15}$/;
    if (!phoneValue) {
      phoneError.textContent = "Phone number is required.";
      isValid = false;
    } else if (!phonePattern.test(phoneValue)) {
      phoneError.textContent =
        "Phone must be 8–15 digits and only numbers.";
      isValid = false;
    }

    // Validasi Message
    if (!messageInput.value.trim()) {
      messageError.textContent = "Message is required.";
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // Jika valid, tampilkan hasil di kolom kanan
    document.getElementById("result-name").textContent =
      nameInput.value.trim();
    document.getElementById("result-email").textContent = emailValue;
    document.getElementById("result-phone").textContent = phoneValue;
    document.getElementById("result-message").textContent =
      messageInput.value.trim();

    // Tampilkan waktu sekarang
    const now = new Date();
    const timeString = now.toLocaleString("id-ID", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    document.getElementById("current-time").textContent = timeString;

    alert("Form submitted successfully!");
    form.reset();
  });
});
