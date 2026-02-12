import express from "express";
import path from "path";
import { readBooks, addBook } from "./services/bookFileDb";

const app = express();
const PORT = 3000;

// TODO 5–7: middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

// TODO 8: GET /
app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

// TODO 9: GET /books
app.get("/books", (req, res) => {
  const books = readBooks();
  res.json(books);
});

// TODO 10: POST /books/add
app.post("/books/add", (req, res) => {
  const { bookName } = req.body;

  if (!bookName || bookName.trim() === "") {
    return res.status(400).send("Book name is required");
  }

  addBook(bookName);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
