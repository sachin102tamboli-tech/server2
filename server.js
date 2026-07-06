


const cors = require('cors')
const express = require('express');

const port = 3000;
const blogs = [
    {
        id : 1,
        title : 'Node JS',
        author : 'Sachin',
        content : 'Still water runs deep...',
        createdat : 13115653,
        uodatedAt : null
    },
    {
        id : 2,
        title : 'Node JS',
        author : 'Prashant',
        content : 'Just be in present...',
        createdat : 13115653,
        uodatedAt : null

    }
]
const app = express()
     app.use(express.json())

 app.use(cors({ 
      origin:"*",
      credentials:true,          
      methods:['GET','POST','PUT','PATCH','DELETE']   
   }))



app.get('/blogs', (req,res) =>{
    res.status(200).json({
        status : true,
        data : blogs
    })

    
})

app.get('/blogs/:id',(req,res)=>{
    const id = Number(req.params.id);
    const blog = blogs.find(b=> b.id == id)

    if(!blog){
        return res.status(404).json({
            success : false,
            message : `Blog with ${id} is not found`
        })
    }
        res.status(200).json({
            status : true,
            data : blog
        }) 
        console.log(blog)
})

   
app.post('/blogs', (req,res)=>{
   
    console.log(req.body); 

    let {title, content}= req.body
        if(!title || !content){
            return res.status(400).json({
                success : false,
                message : 'Please Enter Title or Content!!!'
            })
        }
    
        let newObj ={
            title,
            content,
            
            id : Date.now().toString()
    }
    blogs.push(newObj)
    res.status(201).json({
        success :true,
        data : newObj,
        message : "Record Added Successfully"
    })
  
    //  res.status(500).json({
    //          success : false,
    //          message : 'Error in adding blog',
    //          error : error.message
    //  })        
})
// app.get("/",(req,res)=>{
//     res.send("backend is running")
// });

app.patch('/blogs/:id', (req, res) => {

    const blogId = Number(req.params.id);
    const { title, content, author } = req.body;
    
    const index = blogs.findIndex(b => b.id == blogId);

    if (index === -1) {
        return res.status(404).json({
            success: false,
           
        });
    }
let updatedObj = {
    ...blogs[index],
    ...req.body,
    updatedAt : Date.now().toString()
}

blogs[index] = updatedObj;

    blogs[index].updatedAt = Date.now();

    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: blogs[index]
    });
});

app.delete('/blogs/:id',(req,res)=>{

    let blogId = Number(req.params.id)
    let commentIndex = blogs.findIndex(b=> b.id == blogId)
        if(commentIndex == -1){
            return res.status(404).json({
                success : false,
                data : `blog with id ${blogId} not found`
            })
        }
    let deleteblog= blogs.splice(commentIndex,1)
    res.status(200).json({
        success : true,
        message : `Blog with id ${blogId} deleted successfully...`,
        data : deleteblog
    })    
    
})
app.listen((port), ()=>{ 
         console.log(`server is running on : http://localhost:${port}/blogs`);
         
})