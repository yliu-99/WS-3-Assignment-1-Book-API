// require express module, and adding the route for books
const express = require('express');
const booksRouter = require('./routes/books');
// require body-parser
const bodyParser = require('body-parser');
// calling express function through a variable to create an express app
const app = express();
// define the port number
const PORT = 3000;

// calling body-parser to parse data into JSON
app.use(bodyParser.json());

// adding the books router so that it responds to requests to /books
app.use('/books', booksRouter);

// mking the server respond with a 404 error message for undefined routes
app.use('/',(req,res)=> {
    res.status(404).send('Page not found');
});

// Listen for the server
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}/`);
});

