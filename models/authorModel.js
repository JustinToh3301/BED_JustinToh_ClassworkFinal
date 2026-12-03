const sql = require('mssql');
const dbConfig = require("../dbConfig");




async function getAllAuthors(){
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query('SELECT AuthorID, Name FROM Author');
    return result.recordset;
  
  } finally {if(connection){
    await connection.close();
  }
    
  }
}; 

async function getAuthor (authorId){
  
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('authorId', sql.Int, authorId);
    const result = await request.query('SELECT AuthorID, Name FROM Author WHERE AuthorID = @authorId');
    return result.recordset[0] || null
  } finally { if (connection) {await connection.close();}
    
  }
};


 async function createAuthor (authorId , name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', sql.Int, authorId);
    request.input('name', sql.NVarChar, name);
    const result = await request.query(
      'INSERT INTO Author (authorId, Name) OUTPUT INSERTED.* VALUES (@authorId, @name)'
    );
    return result.recordset[0] || null;
  } 
  finally { if (connection) await connection.close();
    
  }
};

async function updateAuthor (name , authorId){
  
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('authorId', sql.Int, authorId);
    request.input('name', sql.NVarChar, name);
    const result = await request.query(
      'UPDATE Author SET Name = @name OUTPUT INSERTED.* WHERE AuthorID = @authorId'
    );
    return result.recordset[0] || null;
  } finally { if (connection) {await connection.close();}
    
  }
};



async function deleteAuthor(authorId) {
  
 
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('authorId', sql.Int, authorId);
    const result = await request.query('DELETE FROM Author WHERE AuthorID = @authorId');
    return result.rowsAffected[0] > 0
  
  } 
  finally { if (connection) await connection.close()}
    
  };




module.exports = {getAllAuthors , getAuthor , createAuthor , updateAuthor , deleteAuthor}