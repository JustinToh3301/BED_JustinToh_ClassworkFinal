const authorModel = require('../models/authorModel'); 

async function getAllAuthors (req, res) {
 
  try {
    const result = await authorModel.getAllAuthors();
    return res.status(200).json(result);
  } catch (err) {
    console.error('GET /authors error:', err);
    res.status(500).json({ error: 'Database error' });
  } 
    
  }; 


async function getAuthor (req, res){
  const authorId = parseInt(req.params.id, 10);
  if (isNaN(authorId)) {
    return res.status(400).json({ error: 'Invalid author id' });
  }
 
  try {
       const author = await authorModel.getAuthor(authorId)
    if (author == null) {
      return res.status(404).json({ error: 'Not found' });
    }
    return res.status(200).json(author);
  } catch (err) {
    console.error('GET /authors/:id error:', err);
    return res.status(500).json({ error: 'Database error' });
 
    
  }
};


async function createAuthor (req, res)  {
  
  try {
    const author = await authorModel.createAuthor(req.body.authorId , req.body.name)
    res.status(201).json(author);
  } catch (err) {
    console.error('POST /authors error:', err);
    res.status(500).json({ error: 'Database error' });
  }
  };



async function updateAuthor(req, res) {
  const authorId = parseInt(req.params.id, 10);
  const name = req.body.name;

  if (isNaN(authorId) || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Invalid author data' });
  }

  try {
    const author = await authorModel.updateAuthor(name.trim(), authorId);
    if (author === null) {
      return res.status(404).json({ error: 'Not found' });
    }
    return res.status(200).json(author);
  } catch (err) {
    console.error('PUT /authors/:id error:', err);
    return res.status(500).json({ error: 'Database error' });
  }
}


 async function deleteAuthor (req, res) {
  const authorId = parseInt(req.params.id, 10);
  if (isNaN(authorId)) {
    return res.status(400).json({ error: 'Invalid author id' });
  }
  
  try {
    const deleted = await authorModel.deleteAuthor(authorId)
    if (deleted === null) {
      return res.status(404).json({ error: 'Not found' });
    }
    return res.status(204).send();
  } catch (err) {
    console.error('DELETE /authors/:id error:', err);
    return res.status(500).json({ error: 'Database error' });
  } 
    
  }
;















module.exports = { getAllAuthors, getAuthor, createAuthor, updateAuthor , deleteAuthor };