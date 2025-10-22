import express from "express"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3001
const BOOKS_FILE = path.join(__dirname, "books.json")

// Middleware
app.use(express.json())

// Helper function to read books from file
function readBooks() {
  try {
    if (!fs.existsSync(BOOKS_FILE)) {
      return []
    }
    const data = fs.readFileSync(BOOKS_FILE, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading books file:", error.message)
    return []
  }
}

// Helper function to write books to file
function writeBooks(books) {
  try {
    fs.writeFileSync(BOOKS_FILE, JSON.stringify(books, null, 2), "utf-8")
    return true
  } catch (error) {
    console.error("Error writing books file:", error.message)
    return false
  }
}

// Helper function to get next ID
function getNextId(books) {
  if (books.length === 0) return 1
  return Math.max(...books.map((b) => b.id)) + 1
}

// GET /books - Return all books
app.get("/books", (req, res) => {
  try {
    const books = readBooks()
    res.json(books)
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve books" })
  }
})

// GET /books/available - Return only available books
app.get("/books/available", (req, res) => {
  try {
    const books = readBooks()
    const availableBooks = books.filter((book) => book.available === true)
    res.json(availableBooks)
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve available books" })
  }
})

// POST /books - Add a new book
app.post("/books", (req, res) => {
  try {
    const { title, author, available } = req.body

    // Validation
    if (!title || !author || available === undefined) {
      return res.status(400).json({
        error: "Missing required fields: title, author, available",
      })
    }

    const books = readBooks()
    const newBook = {
      id: getNextId(books),
      title,
      author,
      available,
    }

    books.push(newBook)

    if (!writeBooks(books)) {
      return res.status(500).json({ error: "Failed to save book" })
    }

    res.status(201).json(newBook)
  } catch (error) {
    res.status(500).json({ error: "Failed to create book" })
  }
})

// PUT /books/:id - Update a book
app.put("/books/:id", (req, res) => {
  try {
    const bookId = Number.parseInt(req.params.id, 10)

    if (isNaN(bookId)) {
      return res.status(400).json({ error: "Invalid book ID" })
    }

    const { title, author, available } = req.body

    // At least one field must be provided
    if (title === undefined && author === undefined && available === undefined) {
      return res.status(400).json({
        error: "At least one field (title, author, available) must be provided",
      })
    }

    const books = readBooks()
    const bookIndex = books.findIndex((b) => b.id === bookId)

    if (bookIndex === -1) {
      return res.status(404).json({ error: "Book not found" })
    }

    // Update only provided fields
    if (title !== undefined) books[bookIndex].title = title
    if (author !== undefined) books[bookIndex].author = author
    if (available !== undefined) books[bookIndex].available = available

    if (!writeBooks(books)) {
      return res.status(500).json({ error: "Failed to update book" })
    }

    res.json(books[bookIndex])
  } catch (error) {
    res.status(500).json({ error: "Failed to update book" })
  }
})

// DELETE /books/:id - Delete a book
app.delete("/books/:id", (req, res) => {
  try {
    const bookId = Number.parseInt(req.params.id, 10)

    if (isNaN(bookId)) {
      return res.status(400).json({ error: "Invalid book ID" })
    }

    const books = readBooks()
    const bookIndex = books.findIndex((b) => b.id === bookId)

    if (bookIndex === -1) {
      return res.status(404).json({ error: "Book not found" })
    }

    const deletedBook = books.splice(bookIndex, 1)[0]

    if (!writeBooks(books)) {
      return res.status(500).json({ error: "Failed to delete book" })
    }

    res.json({ message: "Book deleted successfully", book: deletedBook })
  } catch (error) {
    res.status(500).json({ error: "Failed to delete book" })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err)
  res.status(500).json({ error: "Internal server error" })
})

// Start server
app.listen(PORT, () => {
  console.log(`📚 Books API server running on http://localhost:${PORT}`)
  console.log(`GET /books - Get all books`)
  console.log(`GET /books/available - Get available books`)
  console.log(`POST /books - Create a new book`)
  console.log(`PUT /books/:id - Update a book`)
  console.log(`DELETE /books/:id - Delete a book`)
})
