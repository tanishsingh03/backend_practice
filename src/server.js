const app = require('./app'); // Import the Express app from app.js

const PORT = process.env.PORT || 3301;


//Http verb or routes
// HTTP VERBS && Routes (or paths)
// The method informs the nature of request and the route is a further subdirectory 
//(basically we direct the request to the body of code to respond appropriately, and these locations or routes are called endpoints)


app.get('/', (req, res) => {
  //this is an endpoint
  console.log('GET /');
  res.sendStatus(200);

})





app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



