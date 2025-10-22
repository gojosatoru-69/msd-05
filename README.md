# Express.js Books API

A simple file-based REST API for managing a collection of books using Express.js and JSON file storage.

## Features

- ✅ GET all books
- ✅ GET available books only
- ✅ POST new books with auto-increment IDs
- ✅ PUT to update book details
- ✅ DELETE books by ID
- ✅ Graceful error handling
- ✅ File-based persistence (no database required)

## Installation

\`\`\`bash
npm install
\`\`\`

## Running the Server

\`\`\`bash
# Start the server
npm start

# Or with auto-reload during development
npm run dev
\`\`\`

The server will start on `http://localhost:3001`

## API Endpoints

### GET /books
Returns all books in the collection.

\`\`\`bash
curl http://localhost:3001/books
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": 1,
    "title": "Atomic Habits",
    "author": "James Clear",
    "available": true
  }
]
\`\`\`

### GET /books/available
Returns only books that are available.

\`\`\`bash
curl http://localhost:3001/books/available
\`\`\`

### POST /books
Creates a new book with an auto-incremented ID.

\`\`\`bash
curl -X POST http://localhost:3001/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "available": true
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "id": 3,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "available": true
}
\`\`\`

### PUT /books/:id
Updates a book by ID. You can update any combination of fields.

\`\`\`bash
curl -X PUT http://localhost:3001/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "available": false
  }'
\`\`\`

### DELETE /books/:id
Deletes a book by ID.

\`\`\`bash
curl -X DELETE http://localhost:3001/books/1
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Book deleted successfully",
  "book": {
    "id": 1,
    "title": "Atomic Habits",
    "author": "James Clear",
    "available": true
  }
}
\`\`\`

## Error Handling

The API handles various error scenarios:

- **400 Bad Request**: Missing required fields or invalid ID format
- **404 Not Found**: Book ID doesn't exist
- **500 Internal Server Error**: File I/O errors or server issues

Example error response:
\`\`\`json
{
  "error": "Book not found"
}
\`\`\`

## File Structure

\`\`\`
.
├── server.js       # Main Express application
├── books.json      # Book data storage
├── package.json    # Dependencies and scripts
└── README.md       # This file
\`\`\`

## Notes

- All data is persisted to `books.json`
- IDs are auto-incremented based on the highest existing ID
- The `available` field is required when creating books
- Partial updates are supported on PUT requests
