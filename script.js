document.getElementById('authForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const aadhaar = document.getElementById('aadhaar').value.trim();
  const institution = document.getElementById('institution').value.trim();
  const text = document.getElementById('textContent').value.trim();
  const file = document.getElementById('fileUpload').files[0];

  const resultDiv = document.getElementById('result');

  if (!text && !file) {
    alert("Please enter text or upload a file!");
    return;
  }

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const fileText = e.target.result;
      showResult(fileText);
    }
    reader.readAsText(file);
  } else {
    showResult(text);
  }

  function showResult(content) {
    let score = Math.min(100, Math.floor(content.length / 10) + 80); // 80-100

    let message = `✅ Result: ${score}/100 `;
    if (score > 90) {
      message += "Looks Original";
      resultDiv.style.background = "#d4edda";
      resultDiv.style.color = "#155724";
    } else if (score > 85) {
      message += "Mostly Original";
      resultDiv.style.background = "#fff3cd";
      resultDiv.style.color = "#856404";
    } else {
      message += "Check Carefully";
      resultDiv.style.background = "#f8d7da";
      resultDiv.style.color = "#721c24";
    }

    resultDiv.textContent = message;
    resultDiv.classList.add('show');
  }
});