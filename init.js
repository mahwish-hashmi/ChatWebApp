const mongoose= require("mongoose");
// import {Chat} from '/models/chat.js';
const Chat=require("./models/chat.js");

async function main() {
    
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main().then(()=>{

    console.log("connection successfull");
    
}).catch((err)=>console.log(err));


const allChats = [];

const users = ["neha", "priya", "rahul", "amit", "anita", "rohit", "sonu", "preeti"];
const messages = [
    "send me your pic",
    "are you coming tonight?",
    "call me when free",
    "haha that was funny!",
    "don’t talk to me!",
    "I miss you ❤️",
    "check this out",
    "what’s your plan tomorrow?",
    "we need to talk",
    "send me your notes"
];

for (let i = 0; i < 5; i++) {
    const from = users[Math.floor(Math.random() * users.length)];
    let to;
    do {
        to = users[Math.floor(Math.random() * users.length)];
    } while (to === from); // make sure from ≠ to

    const msg = messages[Math.floor(Math.random() * messages.length)];
    
    const chat = {
        from,
        to,
        msg,
        created_at: new Date(Date.now() - Math.floor(Math.random() * 1000000000)) // random past time
    };

    allChats.push(chat);
}

Chat.insertMany(allChats);
