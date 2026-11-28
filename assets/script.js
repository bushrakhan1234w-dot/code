
document.addEventListener("DOMContentLoaded", function () {

  // Automatically select package from URL
  const params = new URLSearchParams(window.location.search);
  const selectedPackage = params.get("package");
  const packageSelect = document.getElementById("packageSelect");

  if (selectedPackage && packageSelect) {
    const value = selectedPackage.toLowerCase();

    const option = [...packageSelect.options].find(item =>
      item.text.toLowerCase().includes(value.split(" ")[0])
    );

    if (option) {
      packageSelect.value = option.value;
    } else if (value.includes("hajj")) {
      packageSelect.value = "Hajj";
    }
  }

  // Contact form
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const data = new FormData(form);

      const name = data.get("name");
      const email = data.get("email");
      const phone = data.get("phone");
      const selected = data.get("package");
      const message = data.get("message");

      const subject = encodeURIComponent(
        "Travel Enquiry - " + selected
      );

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nPackage: ${selected}\nMessage: ${message}`
      );

      document.getElementById("formMessage").textContent =
        "Opening your email application...";

      window.location.href =
        `mailto:hello@bushratravel.com?subject=${subject}&body=${body}`;
    });
  }

});
