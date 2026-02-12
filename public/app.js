// TODO 13–14
async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();

  const el = document.getElementById("book-list");
  el.innerHTML = books
    .map((b) => `<div>${b.bookNo}. ${b.bookName}</div>`)
    .join("");
}

window.addEventListener("DOMContentLoaded", loadBooks);

