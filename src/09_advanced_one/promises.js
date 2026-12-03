

const promiseOne=new Promise(function(res,rej){
    //do async task 
    // DB calls ,Cryptography,
    setTimeout(()=>{
        console.log("async task is completed");
        res()
    },1000)

})
promiseOne.then(()=>{
    console.log("promiseOne is completed");
    
})
new Promise((resolve, reject) => {
      setTimeout(()=>{
        console.log("async task is completed");
        resolve()
    },1000)
}).then(()=>{
    console.log("working");
    
})
const promiseThree=new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve({
            username:"alex",
            userage:19
        })
    },2000)
})
promiseThree.then((user)=>{
console.log(user.username);
console.log(user);


})
const promiseFour=new Promise((resolve, reject) => {
let error=false
    setTimeout(() => {
        if(!error){
            resolve({
            username:"alex",
            userage:19
        }) 
        }
        else{
            reject(console.log("something went wrong")
            )
        }
    }, 2000);
})
promiseFour
.then((user)=>{
    console.log(user);
    return user.username// iske jp value return hotay hy woh aglay .then me wapis miltay hy 
    
})
.then((username)=>{
    console.log(username);
    
})
.catch((err)=>console.log(err))
.finally(()=>{
    console.log("your promises is finaaly resolve or reject bcz finallay always run in all position and condition");
    
})
// hum promises me async await  istimal kar sakte hy but 
//  but jab bah hum async await use kare gy toh hum try and catch bah use kare gy 
// bcz async await error ko handling nhi karte hy lekin ye kam try and catch achi tarha se karta hy
//  ,

const promiseFive=new Promise((resolve, reject) => {
    let error=true
    setTimeout(() => {
        if(!error){
            resolve({
            username:"ayesha",
            userage:23
        }) 
        }
        else{
            reject(console.log("something went wrong") )
        }
    }, 2000);
})
async function consumePromiseFive() {
   try {const response=await promiseFive
    console.log(response.username);}
    catch(err){
console.log(err);

    }
    
}
consumePromiseFive()
// hum real example me bah work karsakte hy


async function getalluser() {
    try{const response=await fetch("https://jsonplaceholder.typicode.com/users")
    
const data= await  response.json()  // in both me await kyu ayega bcz jab values atay hy toh thora time lety hy
data.forEach(user => {
    console.log(user.username);
    
    
});

}
catch(err){
    console.log("err :", err);
    
}

    
}
getalluser()// zaroori nhi foreach lagao hum single value bah ya pura data ko bah read kar sakte hy
// and ye kam fetch .then and catch se bah kar sakte hy
fetch("https://jsonplaceholder.typicode.com/users")
.then((response)=>{
   return response.json()
   

})
.then((data)=>{
// console.log(data);
data.forEach((user)=>{
    console.log(user.username);
    const li=document.createElement("li")
    li.textContent=user.username
    document.querySelector("ul").appendChild(li)

    
})


})
.catch((err)=>{
    console.log(err);
    
})
