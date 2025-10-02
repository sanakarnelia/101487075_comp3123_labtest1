function resolvedPromise(){
    return new Promise((resole)=>{
        setTimeout(()=>{
            resole("message : Delayed Success!")
        },500);
    });
}
function rejectedPromise(){
    return new Promise((_,reject)=>{
        setTimeout(()=>{
            reject("error:delayed exception!")
        },500);
    });
}

resolvedPromise().then((message)=>console.log(message));
rejectedPromise().catch((error)=>console.log(error));