const express= require("express");
const mongoose=require("mongoose");
const app=express();
let port=8080;
const path= require("path");
const Chat=require("./models/chat.js");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended: true}));
const methodOverride = require('method-override');// it imports the method-override module, which allows you to use HTTP verbs such as PUT or DELETE in places where the client doesn't support it

app.use(methodOverride('_method'));// it sets up method-override to look for a query parameter named "_method" in the request URL and override the HTTP method accordingly





async function main() {
    
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main().then(()=>{

    console.log("connection successfull");
    
}).catch((err)=>console.log(err));


app.get('/',(req,res) => {
    res.send("Root is working");
})

app.get("/chats",async (req,res)=>{

     let chats = await Chat.find()
    
     res.render('index.ejs',{chats});
     
});

app.get("/chats/new",(req,res)=>{
    
    res.render("new.ejs");

});

app.post("/chats",(req,res)=>{

  
    let {from,to,msg}=req.body;
   
    let newChat=new Chat({

        from: from,
        msg: msg,
        to:to,
        created_at: new Date()

    });

    newChat.save().then((res)=>{
        console.log("chat was saved");
          
    }).catch(err=>{

        console.log(err);
        
    })

    res.redirect("/chats");

});

//edit route

app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;

    // 1️⃣ Check if id is valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).send("Invalid Chat ID");
    }

    // 2️⃣ Fetch chat
    let chat = await Chat.findById(id);

    if (!chat) {
        return res.status(404).send("Chat not found");
    }

    res.render("edit.ejs", { chat });
});

//update route

app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { newMsg } = req.body;

    let updatedChat = await Chat.findByIdAndUpdate(
        id,
        { msg: newMsg },
        { runValidators: true, new: true }
    );

    console.log(updatedChat);
    res.redirect('/chats');
});


// delete route 
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).send("Invalid chat id");
    }

    let chat = await Chat.findById(id);
    if (!chat) {
        return res.status(404).send("Chat not found");
    }

    try {
        await Chat.deleteOne({ _id: id });
        res.redirect("/chats");
    } catch (err) {
        console.log(err);
        res.status(500).send("Chat not deleted");
    }
})

app.use('/',(req, res) => {
    throw new ExpressError
});


app.listen(8080,()=>{

    console.log("Server is listening on port: "+port);
    

})