function lowerCaseWords(MixArray){
    return new Promise((resolve, reject)=>{
       
      const filterArray = [];
      MixArray.forEach(item => {
             if (typeof item === "string") {
                 filterArray.push(item.toLowerCase());
           }
           });
          
        if(filterArray.length >0){
            resolve(filterArray);
        }
        else{
            reject("No string elemet found!")
        }                    

    });
}

const MixArray= ['pizza',10,true,25,false,'wings'];


//call
lowerCaseWords(MixArray).then( result => console.log(result))
                        .catch(error=>console.log(error));