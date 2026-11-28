import express from "express"
const app = express()
const port = 3000

app.get('/',(req,res) =>{
    res.send("Welcome my owner !!!!!!!")
})

app.get('/home',(req,res)=>{
    res.send("This is the home page")
})

app.listen(port,(req,res)=>{
    console.log(`server is listing at post ${port}`)
})