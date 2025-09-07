const express = require('express')
const app = express()
const port = 3000

// loading middleware into the app
app.use(express.json()) 

//middleware-> logging , auth ,validation

//creation of a middle ware

// const loggingMiddleware = function(req,res,next){
//   console.log("Logging kr rha hu")
//   next();
// }
// //logging of middleware into the application
// app.use(loggingMiddleware);

// const authMiddleware = function(req,res,next){
//   console.log("auth kr rha hu");
//   // res.send("chlo ghr");
//   next();

// }
// app.use(authMiddleware);

// const validationMiddleware = function(req,res,next){
//   console.log("validation kr rha hu")
//   next();

// }
// app.use(validationMiddleware);

// order bht imp hai

app.get('/', (req, res) => {
  console.log("Main route handler hu");
  console.log(req.body);
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
