// ===========================
// Bookshelf App by Arjun Hafizd
// ===========================

// ==== Global Variables ====
const STORAGE_KEY = "BOOKSHELF_APPS_DATA";
let books = [];

// ==== DOM Element ====
const bookForm = document.getElementById("bookForm");
const titleInput = document.getElementById("bookFormTitle");
const authorInput = document.getElementById("bookFormAuthor");
const yearInput = document.getElementById("bookFormYear");
const isCompleteCheckbox = document.getElementById("bookFormIsComplete");
const incompleteList = document.getElementById("incompleteBookList");
const completeList = document.getElementById("completeBookList");
const searchForm = document.getElementById("searchBook");
const searchInput = document.getElementById("searchBookTitle");

// ==== Utilitas ====
function generateId() {
  return +new Date();
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

function createBookElement(book) {
  const bookItem = document.createElement("div");
  bookItem.setAttribute("data-bookid", book.id);
  bookItem.setAttribute("data-testid", "bookItem");
  bookItem.classList.add("book-card");

  const title = document.createElement("h3");
  title.setAttribute("data-testid", "bookItemTitle");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.setAttribute("data-testid", "bookItemAuthor");
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement("p");
  year.setAttribute("data-testid", "bookItemYear");
  year.textContent = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement("div");

  // Tombol pindah rak
  const toggleButton = document.createElement("button");
  toggleButton.setAttribute("data-testid", "bookItemIsCompleteButton");
  toggleButton.textContent = book.isComplete
    ? "Belum selesai dibaca"
    : "Selesai dibaca";
  toggleButton.addEventListener("click", () => toggleBookStatus(book.id));

  // Tombol hapus
  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
  deleteButton.textContent = "Hapus Buku";
  deleteButton.addEventListener("click", () => deleteBook(book.id));

  // Tombol edit
  const editButton = document.createElement("button");
  editButton.setAttribute("data-testid", "bookItemEditButton");
  editButton.textContent = "Edit Buku";
  editButton.addEventListener("click", () => editBook(book.id));

  buttonContainer.append(toggleButton, deleteButton, editButton);
  bookItem.append(title, author, year, buttonContainer);

  return bookItem;
}

// ==== Fungsi Utama ====
function renderBooks(filter = "") {
  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  books
    .filter((book) =>
      book.title.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach((book) => {
      const bookElement = createBookElement(book);
      if (book.isComplete) {
        completeList.appendChild(bookElement);
      } else {
        incompleteList.appendChild(bookElement);
      }
    });
}

function addBook(e) {
  e.preventDefault();
  const newBook = {
    id: generateId(),
    title: titleInput.value,
    author: authorInput.value,
    year: Number(yearInput.value),
    isComplete: isCompleteCheckbox.checked,
  };

  books.push(newBook);
  saveData();
  renderBooks();
  bookForm.reset();
}

function toggleBookStatus(id) {
  const book = books.find((b) => b.id === id);
  if (book) {
    book.isComplete = !book.isComplete;
    saveData();
    renderBooks();
  }
}

function deleteBook(id) {
  if (confirm("Apakah kamu yakin ingin menghapus buku ini?")) {
    books = books.filter((b) => b.id !== id);
    saveData();
    renderBooks();
  }
}

function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (book) {
    const newTitle = prompt("Edit Judul:", book.title);
    const newAuthor = prompt("Edit Penulis:", book.author);
    const newYear = prompt("Edit Tahun:", book.year);

    if (newTitle && newAuthor && newYear) {
      book.title = newTitle;
      book.author = newAuthor;
      book.year = Number(newYear);
      saveData();
      renderBooks();
    }
  }
}

// ==== Pencarian ====
function searchBook(e) {
  e.preventDefault();
  renderBooks(searchInput.value);
}

// ==== Event Listener ====
bookForm.addEventListener("submit", addBook);
searchForm.addEventListener("submit", searchBook);

// ==== Inisialisasi ====
window.addEventListener("DOMContentLoaded", () => {
  loadData();
  renderBooks();
});
