const Joi = require('joi');
const copySchema = Joi.object({
  isbn : Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required()

}); 

const addCopySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).max(255).required(),
  rentalRate: Joi.number().min(2.5).required(),

});






const bookCopyModel = require('../models/bookCopyModel');
const bookModel = require('../models/bookModel');


async function rentCopy (req , res) {
    const {error , value } = copySchema.validate(req.params);
    if (error) return res.status(400).json({error: error.details[0].message})
 
    try{
      const available = await bookCopyModel.checkAvailable(value.isbn , value.copyNo); 
      if (available === null) return res.status(404).json({error : "Error 404 Not Found"});
      if (available === false) return res.status(409).json({error : "Copy is rented out"}); 
      await bookCopyModel.markRented(value.isbn , value.copyNo); 
      res.status(200).json({ ISBN: value.isbn, copyNo: value.copyNo, Status: 'M' });

    } catch(err){
      console.error(err);
      res.status(500).json({error: "Database Error."});
    }
  };


 async function returnCopy (req , res) {
  const {error , value} = copySchema.validate(req.params);
  if (error) return res.status(400).json({error: error.details[0].message});
  
  
  try{
   
    const available = await bookCopyModel.checkAvailable(value.isbn , value.copyNo);
    if (available === null){return res.status(404).json({error: "Error 404 , not found"});}
    if (available === true){return res.status(409).json({error: "Copy is not rented"});}
    await bookCopyModel.markReturned(value.isbn , value.copyNo); 
    res.status(200).json({ISBN: value.isbn, copyNo: value.copyNo, Status: 'D'}); 
  } 
  catch (err) {
    console.error(err);
    res.status(500).json({error : "Database Error"});

  }};
  


 async function getCopy (req , res) {
  
  const { error, value } = copySchema.validate(req.params);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  try{
    
    const copy = await bookCopyModel.getCopy(value.isbn, value.copyNo)
    
    
    if (copy === null || copy === false){
      return res.status(404).json({error: "Result is not found"})
    }
    
    
    
    res.status(200).json(copy)
  } 
  catch (err) {console.error(err);
    res.status(500).json({error: "Database error"})
  }

}; 


  
async function deleteCopy (req , res) {
  const {error , value} = copySchema.validate(req.params);
  if (error) return res.status(400).json({error: error.details[0].message});
try{
  
  const deleted = await bookCopyModel.deleteCopy(value.isbn , value.copyNo)
    
     
    
    if (deleted === false){
      return res.status(404).json({error : "Not found"}); 
    }
    res.status(204).send();}
    catch (err) {console.error(err);
      res.status(500).json({error: 'Database error'}); 
    }
    
  };

async function changeRate(req , res) {
  const {error , value } = copySchema.validate(req.params)
  if (error) return res.status(400).json({error: error.details[0].message});
  
try{
    const rentalrate = req.body.rentalRate;
    const change = await bookCopyModel.changeRate(value.isbn , value.copyNo , rentalrate)
    
    if (change == null){
      return res.status(404).json({error : "Not found"}); 
    }
    res.status(200).json(change);}
    catch (err) {console.error(err);
      res.status(500).json({error: 'Database error'}); 
    }
    
  };


//A classmate wrote createCopy without the book check
//They send A4: POST /books/0000000099/copies with { "copyNo": 1, "rentalRate": 3.00 }. 
// There is no book 0000000099.
//1. Predict: which status code do they get?
//Explain: which line fails, and why? Hint: every copy must belong to a book.
//Fix: which two lines are missing, and where do they go?

//1. status code 500 
//2. Fails on SQL Insert as without the book lookup , getCopy returns null. execution moves straight to addCopy. SQL Server  rejects the INSERT with a foreign key constraint violation because ISBN 0000000099 does not exist in the Book table 
// throwing an error that gets caught by the catch block and returns 500 
//3. const book = await bookModel.getBookByIsbn(value.isbn);
//if (book === null) return res.status(404).json({ error: 'Not found' });












  async function createCopy(req ,res){
  const body = req.body || {};
  const {error , value} = addCopySchema.validate({
  isbn: req.params.isbn,
  copyNo: body.copyNo,
  rentalRate: body.rentalRate,
  });
  if (error) return res.status(400).json({error: error.details[0].message});
  
  
  try{
    const book = await bookModel.getBookIsbn(value.isbn);
    if (book === null) return res.status(404).json({ error: 'Not found' });
   
    const existing = await bookCopyModel.getCopy(value.isbn, value.copyNo);
    if (existing !== null) return res.status(409).json({ error: 'Copy already exists' });
    
    const copy = await bookCopyModel.addCopy(value.isbn, value.copyNo, value.rentalRate);
    res.status(201).json(copy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
  }


















  module.exports = {rentCopy , returnCopy , getCopy , deleteCopy , changeRate , createCopy};






