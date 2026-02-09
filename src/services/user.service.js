exports.createUser = async (name,email)=>{
// Service function
// async for future DB calls
// Takes pure data, NOT req/res
    const user={
        id: Date.now(),
        name,
        email
// Temporary ID generator
// Date.now() → milliseconds timestamp
// .toString() → consistent type
    };
    return user;

}







// HOW REQUEST FLOWS (VERY IMPORTANT)
// POST /api/users
//  ↓
// Route → user.routes.js
//  ↓
// Controller → createUser
//  ↓
// Service → createUser
//  ↓
// Return data
//  ↓
// Controller sends response