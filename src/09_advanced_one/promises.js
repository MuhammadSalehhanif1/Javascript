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
