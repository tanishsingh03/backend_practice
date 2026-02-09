const userService = require('../services/user.service')
// Imports service layer
// Controller delegates work to service





// async → because service may be async (DB later)
// req → request data
// res → response
// next → error handling middleware

exports.getUser=async (req,res,next)=>{
    try{
        const {id}=req.parem;
        const user= {
            id,
            name:"tanish",
            email:"tanish@example.com"
        }
        res.send(user);

    }catch(err){
        next(err);
    }
}








exports.createUser=async (req,res)=>{
try{
    const {name,email} = req.body;
// Extracts data from request body
// Cleaner than req.body.name
// Works because of express.json()


    if(!name || !email){
        throw new Error("Missing required fields");
    }
    const user  = await userService.createUser(name,email);
// userService handles DB logic
// It interacts with the database and returns the created user
// Controller does NOT create user
// Calls service
// Awaits result

    res.status(200).send(user);
}
catch(err){
    next(err);
// Passes error to global error middleware
// Keeps controller clean
// No duplicate error responses
}
};








//notes 
// /////What is async?
// async is a keyword used to write asynchronous code in a synchronous-looking way.

// In simple words:
// 👉 It lets your program start a task, wait for it to finish without blocking, and continue smoothly.

// Think of it like ordering food 🍔:
// You order → wait for food → meanwhile others can order → you get food when ready.





////////Why do we need async?
// JavaScript is single-threaded.
// If something takes time (API call, DB query, file read), JS should not freeze.







// /////How async works
// 1️⃣ async function
// If you write async before a function:
// async function hello() {
//   return "Hello";
// }

// 👉 It always returns a Promise
// hello().then(res => console.log(res));
// // Hello


// /////2️⃣ await
// await is used inside an async function to wait for a Promise.
// async function getUser() {
//   const user = await fetchUser(); // wait here
//   console.log(user);
// }


// /////What await does:
// Pauses that function only
// Does NOT block the whole program




// async function always returns a Promise
// ✅ Use try/catch for error handling




//////// When should YOU use async?
// Use async when dealing with:
// API calls (fetch, axios)
// Database queries (Prisma, Mongo, SQL)
// File system operations
// Timers / network requests
// (aka: anything that takes time)






//////// What is req.body?
// req.body is the data sent by the client to the server in the HTTP request body.
// You mostly see it in POST / PUT / PATCH requests.
// In Node.js + Express:
// req → request
// body → data sent by client
// 👉 So, req.body = user input / payload