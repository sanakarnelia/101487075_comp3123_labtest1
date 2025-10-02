const fs = require('fs');
const path = require('path');

// create a Logs directory, if it does not exist

const DirPath = path.join(process.cwd(),"logs")

if (!fs.existsSync(DirPath)){
    fs.mkdirSync("logs");
    console.log("logs directory created!!")
}

//change the current process to the new Logs directory
process.chdir(DirPath)

//create 10 log files and write some text into the file

for(let i=0; i<10 ;i++){
    fs.writeFileSync(`logs${i}.txt`,`file number: ${i}`)
    console.log(`logs${i}.txt`)

}