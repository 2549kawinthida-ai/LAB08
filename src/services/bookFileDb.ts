import fs from "fs";
import path from "path";

export interface Book {
  bookNo: number;
  bookName: string;
}

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1–2: readBooks
export function readBooks(): Book[] {
  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);
  return data.books;
}

// TODO 3–4: addBook
export function addBook(bookName: string): Book {
  if (!bookName || bookName.trim() === "") {
    throw new Error("Book name is required");
  }

  const raw = fs.readFileSync(dbPath, "utf-8");
  const data = JSON.parse(raw);

  const books: Book[] = data.books;

  const nextId =
    books.length > 0
      ? Math.max(...books.map((b) => b.bookNo)) + 1
      : 1;

  const newBook: Book = {
    bookNo: nextId,
    bookName: bookName,
  };

  books.push(newBook);

  fs.writeFileSync(
    dbPath,
    JSON.stringify({ books: books }, null, 2),
    "utf-8"
  );

  return newBook;
}
