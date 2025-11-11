import 'dotenv/config'
// require('dotenv').config();
import express from 'express'
// js => module and common here we are using module js 

const app = express();
var port = process.env.PORT || 4000


app.get('/',(req,res)=>{
    res.send("hello devi")
})


app.get('/api/questions',(req,res)=>{
    const questions=[
    {
        id:1,
        question: "what is react?",
        options: ["Framework","Library","Language","Tool"],
        answer : "Library",

    },
    {
        id:2,
        question: "what is usesate?",
        options: ["Hook","Component","Function","Object"],
        answer : "Hook",
    },
    {
        id:3,
        question: "jsx stands for?",
        options: ["javascript xml","java syntax","js extenstion","Tool"],
        answer : "javascript xml",

    },
    {
        id:4,
        question: "what is class?",
        options: ["Blueprint","Library","Language","Tool"],
        answer : "Blueprint",
    },
];
res.send(questions);
})

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})