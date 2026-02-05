// ================= CSBS BOOK LIST =================
const books = [
  { title: "Object Oriented Programming", author: "E. Balagurusamy" },
  { title: "Foundation of Data Science", author: "J. S. R. Chidambaram" },
  { title: "Introduction to the Design and Analysis of Algorithms", author: "Anany Levitin" },
  { title: "Data Communication and Networking", author: "Behrouz A. Forouzan" },
  { title: "Programming in C", author: "Reema Thareja" },
  { title: "Smart Grid: An Introduction", author: "Wiley" },
  { title: "Parallel Programming", author: "Peter S. Pacheco" },
  { title: "Data Structures and Algorithms", author: "Michael T. Goodrich" },
  { title: "Algorithms in Python", author: "Michael T. Goodrich" },
  { title: "Cloud Infrastructure and Services", author: "ICFAI" },
  { title: "Fundamentals of Data Science and Analytics", author: "Wiley" },
  { title: "Mobile Cloud Computing", author: "Abraham Silberschatz" },
  { title: "Operating System", author: "Abraham Silberschatz" }
];

// ================= LOAD BOOKS =================
document.addEventListener("DOMContentLoaded", function () {

  const bookGrid = document.getElementById("homeBooks");

  const previewTitle = document.querySelector(".preview h2");
  const previewAuthor = document.querySelector(".preview p");
  const previewDesc = document.querySelector(".preview .desc");
  const previewCover = document.querySelector(".preview .cover");

  // Safety check
  if (!bookGrid) {
    console.error("homeBooks container not found");
    return;
  }

  // Create book cards
  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <span class="book-tag">📘 Book</span>
      <h4>${book.title}</h4>
      <p class="author">${book.author}</p>
      <div class="rating">⭐⭐⭐⭐⭐</div>
    `;

    // Click → update preview panel
    card.addEventListener("click", () => {
      previewTitle.innerText = book.title;
      previewAuthor.innerText = book.author;
      previewDesc.innerText =
        "This book is available in the CSBS Department Library.";
      previewCover.src = "book1.jpg";
    });

    bookGrid.appendChild(card);
  });

  console.log("✅ CSBS books loaded successfully");
});
