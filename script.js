<script src="script.js"></script>
const detailButton = document.getElementById("detailButton");
const detailContent = document.getElementById("detailContent");

detailButton.addEventListener("click", function () {
  detailContent.classList.toggle("hidden");
});