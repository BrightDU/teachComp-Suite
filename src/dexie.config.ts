import Dexie from 'dexie';

//Database
// Create a new Dexie database instance
const db = new Dexie('TeachCompDatabase');


// Define a key-value store (table) in the database
//codeId is the primary key in the projectId table
db.version(1).stores({ 
    projectCode: 'key' 
});


module.exports = db;