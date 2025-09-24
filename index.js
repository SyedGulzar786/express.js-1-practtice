import express from "express"

const app = express();
const port = 3000;

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.post("/",(req,res)=>{
    res.send("post request working")
})

app.get("/users",(req,res)=>{
    res.send([
        {
            userName: "abc",
            age:123
        },
        {
            userName: "xyz",
            age:456
        }
        ,
        {
            userName: "xyz",
            age:456
        }
        ,
        {
            userName: "xyz",
            age:456
        }
        ,
        {
            userName: "xyz",
            age:456
        }
    ])
})

app.listen(port, ()=>{
    console.log("server is running")
})