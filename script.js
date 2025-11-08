// पृष्ठ लोड झाल्यावर पार्श्वभूमी बदलण्याची क्षमता
window.addEventListener("load", () => {
  const bgElement = document.getElementById("background");
  const customPath = bgElement.getAttribute("data-bg");

  if (customPath && customPath.trim() !== "") {
    bgElement.style.backgroundImage = `url('${customPath}')`;
  }

  console.log("Lord Ganesha background loaded ✅");
});
