// require express, and create router object
const express = require("express");
const router = express.Router();

// create a manual middleware to handle requests to search for books by id & handle errors if not found
function findBookById(req, res, next) {
  // convery URL parameter from string to number
  const urlId = Number(req.params.id);
  // look for the book in the array matching the urlId
  const reqBook = books.find((book) => book.id === urlId);
  // handle error if the book is not found
  if (reqBook !== undefined) {
    req.book = reqBook;
      // pass to the next function in the route handler
    next();
  } else {
    res.status(404).send(`Book: ${req.params.id} not found`);
  }
  console.log(reqBook);

}

// the initial book data in the form of an array, the imageUrl is current a placeholder and does not lead to an actual image
const books = [
  {
    id: 1,
    title: "Norwegian Wood",
    author: "Haruki Murakami",
    imageUrl: "images/norwegian-wood.jpg",
    year: 1987,
  },
  {
    id: 2,
    title: "Kafka on the Shore",
    author: "Haruki Murakami",
    imageUrl: "images/kafka-on-the-shore.jpg",
    year: 2002,
  },
  {
    id: 3,
    title: "1Q84",
    author: "Haruki Murakami",
    imageUrl: "images/1q84.jpg",
    year: 2009,
  },
  {
    id: 4,
    title: "The Wind-Up Bird Chronicle",
    author: "Haruki Murakami",
    imageUrl: "images/wind-up-bird.jpg",
    year: 1994,
  },
  {
    id: 5,
    title: "Hard-Boiled Wonderland and the End of the World",
    author: "Haruki Murakami",
    imageUrl: "images/hard-boiled-wonderland.jpg",
    year: 1985,
  },
];

// handle requests
// GET for /books
router.get("/", (req, res) => {
  res.send(books);
});
// GET for specific book by id
router.get("/:id", findBookById, (req, res) => {
  res.send(req.book);
});
// POST a new book to the array
router.post("/", (req, res) => {
    const newBook = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    console.log(newBook);
    res.status(201).send(`Book: ${newBook.title} added successfully!`);
});
// PUT request for updating and deleting books by id
router.put("/:id", findBookById, (req, res) => {
  // update the book object with data from the request body
    Object.assign(req.book, req.body);
    res.status(200).send(`Book: ${req.book.id} updated successfully!`);
});
// DELETE request to delete a book by id
router.delete("/:id", (req, res) => { 
    const urlId = Number(req.params.id);
    // find the index of the book in the array
    const bookIndex = books.findIndex((book) => book.id === urlId);
    // if the book is found and has a valid index, delete with success message, otherwise send an error message
    if (bookIndex !== -1) {
        books.splice(bookIndex, 1);
        res.status(200).send(`Book: ${req.params.id} deleted successfully!`);
    } else {
        res.status(404).send(`Book: ${req.params.id} not found`);
    }
});

// export the router so it can be used in app.js
module.exports = router;
