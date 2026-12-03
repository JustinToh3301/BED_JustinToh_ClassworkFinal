const Joi = require('joi');
const bookSchema = Joi.object({
  isbn : Joi.string().length(10).required(),
  

});  

const bookModel = require("../models/bookModel"); 

async function getAllBooks (req, res){
  const {title} = req.query;
  
  try {
    const books = await bookModel.getAllBooks(title)
    res.status(200).json(books);}
    catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });}}
   

async function getBookIsbn (req , res){
  const {error , value} = bookSchema.validate(req.params);
  if (error){return res.status(400).json({Error : error.details[0].message})};
  try {
    const book = await bookModel.getBookIsbn(value.isbn)
    if ( book === null){
      return res.status(404).json({error: 'Not Found'}); 
    }
    return res.status(200).json(book);
  }
  catch (err){
    console.error(err);
    return res.status(500).json({error: 'Database Error'});

  }
  
}

async function createBook (req , res) {
  const { isbn , title , yearPublish , publisherId , bookCat , authorId} = req.body;

  try {
    const result = await bookModel.createBook(isbn , title , yearPublish , publisherId , bookCat , authorId);

    if (result == null) {
      return res.status(400).json({ error: "Error" });
    }

    return res.status(201).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database Error' });
  }};
 
 














module.exports = {getAllBooks , getBookIsbn , createBook};