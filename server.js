const express=require('express');
const app=express();
const cors=require('cors');
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
const users=[];
const sessions={};
 const token=[ "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m",
    "n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0","1","2","3","4","5","6","7","8","9"];
function generateToken()
{       let token1="";
    for(let i=0;i<32;i++)
    {
        let index=Math.floor(Math.random()*token.length);
        token1+=token[index];
    }
    return token1;
}
app.post('/signup',function(req,res)
{
    const{username,password}=req.body;
    if(!username||!password)
    {
        return res.status(400).json({message:'Username and password are required'});
    }
    const userexist=users.find(u=>u.username===username&&u.password===password);
    if(userexist)
    {
        return res.status(409).json({message:'User already exists'});
    }
    users.push({username,password});
    res.status(201).json({message:'User created successfully'});
});
app.post('/login',function(req,res)
{
    const{username,password}=req.body;
    if(!username||!password)
    {
        return res.status(400).json({message:'Username and password are required'});
    }
    const user=users.find(u=>u.username===username)
    if(!user)
    {
        return res.status(401).json({message:'Invalid username or password'});
    }
    const authToken=generateToken();
    sessions[authToken]=username;
    res.status(200).json({message:'Login successful',token:authToken});
});
function valid(req,res,next)
{
    const authHeader = req.headers.authorization;
const authToken = authHeader.split(" ")[1];
 const username = sessions[authToken];

    if(!username)
    {
        return res.status(401).json({message:'Authorization token is required'});
    }
    if(!username)
    {
        return res.status(401).json({message:'Invalid authorization token'});
    }
    const user=sessions[authToken];
    req.username=user;
    next();

}
app.get('/me',valid,function(req,res)
{
    const authToken=req.headers['authorization'];
    res.status(200).json({message:'loged in user',username:req.username});

})
const PORT=3000;
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));