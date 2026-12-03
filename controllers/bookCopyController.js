const Joi = require('joi');
const copySchema = Joi.object({
  isbn : Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required()

}); 








const bookCopyModel = require('../models/bookCopyModel');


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















  module.exports = {rentCopy , returnCopy , getCopy , deleteCopy , changeRate};






