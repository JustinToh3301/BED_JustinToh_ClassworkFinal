
//Notes Summary: 
// app.js const controller = require(./controller/)
// 
// controller.js require(./model/) require joi 
// req res 
// const [placeholder] = await model.function(value.plainvalue , value.plainvalue)
//
// model.js require(mssql) require(../dbConfig) 
// Model , only return plain values , no req res and status 
//
//






const express = require('express');


const app = express();
app.use(express.json());



const PORT = 3000;
require("./dbConfig");






const bookCopyController = require('./controllers/bookCopyController');
app.put('/books/:isbn/copies/:copyNo/rent' , bookCopyController.rentCopy) 
app.put('/books/:isbn/copies/:copyNo/return' , bookCopyController.returnCopy)
app.get('/books/:isbn/copies/:copyNo' , bookCopyController.getCopy)
app.delete('/books/:isbn/copies/:copyNo' , bookCopyController.deleteCopy)
app.put('/books/:isbn/copies/:copyNo' , bookCopyController.changeRate) 
app.post('/books/:isbn/copies' , bookCopyController.createCopy)


const bookController = require('./controllers/bookController');
app.get('/books' , bookController.getAllBooks)
app.get('/books/:isbn' , bookController.getBookIsbn)
app.post('/books' , bookController.createBook)


const authorController = require('./controllers/authorController'); 
app.get('/authors' , authorController.getAllAuthors)
app.get('/authors/:id' , authorController.getAuthor)
app.post('/authors' , authorController.createAuthor)
app.put('/authors/:id' , authorController.updateAuthor)
app.delete('/authors/:id' , authorController.deleteAuthor)



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});











































// GET all authors


// GET one author



  


// POST a new author




// PUT: change an author's name


// DELETE an author




//GET books








  //get only one copy of book. 



/*
 * Key Notes for Express + mssql Composite-Key Routes (/books/:isbn/copies/:copyNo):
 * 1. Route & params: Express matches :isbn and :copyNo by name (order in path doesn't matter),
 *    and places them on req.params. Keep spelling/casing exact across route, req.params, and @SQL params.
 * 2. Data types: Use sql.Char(10) for ISBN (text, never parseInt), sql.TinyInt for copyNo,
 *    and sql.SmallMoney for rentalRate. Ensure app.use(express.json()) is enabled for req.body.
 * 3. Composite WHERE: Always filter by BOTH ISBN = @isbn AND CopyNo = @copyNo on GET, PUT, and DELETE
 *    so updates or deletes don't affect every copy of a book.
 * 4. SELECT vs. UPDATE/DELETE results:
 *    - SELECT uses result.recordset (check recordset.length === 0 -> 404; return recordset[0] -> 200).
 *    - UPDATE/DELETE use result.rowsAffected[0] (check rowsAffected[0] === 0 -> 404).
 *    - PUT uses OUTPUT INSERTED.* so result.recordset[0] returns the updated row (200).
 *    - DELETE returns 204 with no body: res.status(204).send().
 * 5. Flow & cleanup: Always `return` early on 404s to avoid duplicate responses, return 500 in catch
 *    (including SQL constraint/type errors), and close the connection in `finally`.
 */


//PUT : change one copy's rental rate 



//DELETE almost similar structure to PUT but remove rental rate and change UPDATE to DELETE




  //Check Availability and then mark Rented. No need (req , res) for available or markRent
  // Use PUT (UPDATE) , only result


  


 








