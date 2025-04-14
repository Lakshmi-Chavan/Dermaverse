document.addEventListener("DOMContentLoaded", () => {
    const skinType = localStorage.getItem("skinType");
    const score = Math.floor(Math.random() * 20) + 80; // 80–99
  
    const suggestions = {
      oily: ["Use a gel-based cleanser", "Apply niacinamide", "Avoid heavy moisturizers"],
      dry: ["Use a cream cleanser", "Moisturize twice a day", "Use hyaluronic acid"],
      combination: ["Use balanced products", "Apply lightweight sunscreen", "Use exfoliants weekly"],
      normal: ["Maintain regular care", "Hydrate and protect", "Gentle cleanser"]
    };
  
    document.getElementById("skinTypeResult").textContent = skinType;
    document.getElementById("scoreResult").textContent = score;
  
    const suggestionList = document.getElementById("suggestions");
    suggestions[skinType].forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      suggestionList.appendChild(li);
    });
  });
  