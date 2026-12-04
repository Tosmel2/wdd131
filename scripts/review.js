
// Get the previous review count from localStorage
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

reviewCount++;

// Save the updated count
localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#reviewCounter").textContent = reviewCount;

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;
