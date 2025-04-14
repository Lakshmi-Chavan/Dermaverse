function analyzeSkin() {
    const skinType = document.getElementById("skinType").value;
    const imageInput = document.getElementById("imageInput");
  
    if (!imageInput.files.length) {
      alert("Please upload an image.");
      return;
    }
  
    // Save to localStorage (simulate backend passing)
    localStorage.setItem("skinType", skinType);
    localStorage.setItem("imageUploaded", true);
  
    // Redirect to results page
    window.location.href = "results.html";
  }
  
  // Show preview
  document.getElementById("imageInput").addEventListener("change", function () {
    const file = this.files[0];
    const preview = document.getElementById("preview");
    preview.src = URL.createObjectURL(file);
  });
  