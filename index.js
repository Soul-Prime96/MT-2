const express=require('express');
const fs=require('fs');
const app=express();

app.get('/', (req,res)=>{
    fs.readFile('./pages/Display.html', 'UTF-8', (err,data)=>{
        if(err){
            console.log("Error!!");
        }
        res.send(data);
    });
});
app.get('/gallery', (req,res)=>{
    fs.readFile('./pages/Gallery.html', 'UTF-8', (err,data)=>{
        if(err){
            console.log("Error!!");
        }
        res.send(data);
    });
});
app.get('/service', (req,res)=>{
    fs.readFile('./pages/Services.html', 'UTF-8', (err,data)=>{
        if(err){
            console.log("Error!!");
        }
        res.send(data);
    });
});



app.listen(8000, ()=>{
    console.log('Server running at http://localhost:8000/')
}); 