//const express=require('express');
import express from "express";
import dotenv from "dotenv";
import {sql} from "./src/config/db.js";
import cors from "cors";
// import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./src/routes/transactionsRoute.js"
dotenv.config();

const app=express();
app.use(cors({
  origin: "http://localhost:8081",
  credentials: true
}));

app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Hello World");
});

// app.use(rateLimiter);
const PORT=process.env.PORT || 3000;

// connectDB(process.env.DATABASE_URL);

async function connectDB(){
    try {
        await sql `CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
    console.log("Connected to database successfully");
    }catch(error){
        console.log("Error connecting to database",error);
        process.exit(1);//status code 1 means failure,0 means success
    }
}
app.use(express.json());
// app.use((req,res,next)=>{
//     console.log("Hey we a req,the method is",req.method);
//     next()
// })

app.use("/api/transactions",transactionsRoute);
// app.use("/api/products",transactionsRoute);

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
})