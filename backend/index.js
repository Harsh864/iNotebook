const connectToMongo = require('./db');
connectToMongo();

const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

// app.use('/api/note',require('./routes/note'))
// app.use('/api/auth',require('./routes/auth'))
app.use("/",(req,res)=>{
  res.send("You are back")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})