// 🌗 Light / Dark Mode Toggle
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// 📧 EmailJS Init
(function(){
  emailjs.init("icS9iLkVCkxhHgknn");
})();

// 📝 Waitlist Form Submission
document.getElementById("waitlistForm").addEventListener("submit", function(e){
  e.preventDefault();

  emailjs.sendForm(
    "service_x2o4oud",
    "template_mlo9sah",
    this
  ).then(
    function() {
      alert("✅ Thanks! You’re successfully added to MedNow waitlist 🚀");
      document.getElementById("waitlistForm").reset();
    },
    function(error) {
      alert("❌ Something went wrong. Please try again.");
      console.error("EmailJS Error:", error);
    }
  );
});
