const express = require("express");
const app =express();
app.use(express.json());
let blogs=[{id:1,title:"My title",desc:"Coding mutlb coding blocks"},
    {id:2,title:"My title",desc:"Coding mutlb coding blocks"},
        {id:3,title:"My title",desc:"Coding mutlb coding blocks"},
        {id:4,title:"My title",desc:"Coding mutlb coding blocks"}
    ]
app.get('/home', (req, res) => {
  res.sendFile(__dirname+"/index.html")
})
app.get("/post",(req,res)=>{
    res.send({
        id:1,
        title:"My title",
        desc:"Coding mutlb coding blocks"
    })
})
app.get("/blogs",(req,res)=>{
    res.json(blogs)  
})
let blog=null
app.get("/getOneBlogs",(req,res)=>{
    console.log(req.query);
    let id=req.query.id;
    let na=req.query.desc;
    let titl=req.query.title;
    console.log(na);
    console.log(titl);
    console.log(id);
   res.json("Bhai recieve ho gya")
})

app.get("/home",(req,res)=>{
    res.sendFile("index.html");
})

app.get("/threeparameter",(req,res)=>{
    console.log(req.query);
    let age=req.query.age;
    let isMarried=req.query.isMarried;
    let address=req.query.address;
    console.log(age,isMarried,address);
    res.send("Aa gya bhai");
})


app.get("/helo/:name/:age/:address",(req,res)=>{
    console.log(req.params);
    let na = req.params.name;
    let ag = req.params.age;
    let add = req.params.address;
    console.log(na);
    console.log(ag);
    console.log(add);
    res.send("Data received");
});

app.post("/addblog", (req, res) => {

    let title = req.body.title;
    let desc = req.body.desc;
    console.log(title, desc);
    let newblog = {
        id: Math.floor(Math.random() * 1000000),
        title: title,
        desc: desc
    };
    blogs.push(newblog);
    res.json({
        message: "New blog added successfully",
        blog: newblog
    });
});

app.get("/post",(req,res)=>{
    res.send({
        id:1,
        title:"My title",
        desc:"Coding mutlb coding blocks",
        id:2,
        title:"My title",
        desc:"Coding mutlb coding blocks"
    })
})







app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})