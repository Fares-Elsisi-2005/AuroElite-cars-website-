  // =================== Contact Form Confirmation ===================
    function handleSubmit(e) {
      e.preventDefault();
      alert("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.");
      document.getElementById("contactForm").reset();
      return false;
    }
  