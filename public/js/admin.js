(function () {
  var ratingInput = document.getElementById("rating");
  var ratingFront = document.getElementById("ratingStarsFront");
  var ratingValue = document.getElementById("ratingValue");

  function updateRating() {
    var value = parseFloat(ratingInput.value);
    ratingFront.style.width = (value / 5) * 100 + "%";
    ratingValue.textContent = value.toFixed(1) + " / 5";
  }

  if (ratingInput) {
    ratingInput.addEventListener("input", updateRating);
    updateRating();
  }

  var chips = document.querySelectorAll(".platform-chip");
  chips.forEach(function (chip) {
    var input = chip.querySelector("input");
    if (input.checked) chip.classList.add("checked");
    input.addEventListener("change", function () {
      chips.forEach(function (c) {
        c.classList.remove("checked");
      });
      chip.classList.add("checked");
    });
  });

  var imageInput = document.getElementById("image");
  var preview = document.getElementById("imagePreview");
  var fileName = document.getElementById("fileName");
  if (imageInput && preview) {
    imageInput.addEventListener("change", function () {
      var file = imageInput.files[0];
      if (!file) {
        preview.hidden = true;
        if (fileName) fileName.textContent = "No file chosen";
        return;
      }
      if (fileName) fileName.textContent = file.name;
      var reader = new FileReader();
      reader.onload = function (e) {
        preview.src = e.target.result;
        preview.hidden = false;
      };
      reader.readAsDataURL(file);
    });
  }
})();
