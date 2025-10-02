const fs = require('fs');
const path = require('path');


const DirPath = path.join(process.cwd(),"logs")

//remove all the files from the Logs directory, if exists
//output the file names to delete

if(fs.existsSync(DirPath)){
    fs.readdirSync(DirPath).forEach((file) => {
    const filePath = path.join(DirPath, file);
    console.log(`Deleting files.......${file}`);
    fs.unlinkSync(filePath);
    
  });
  //remove the Logs directory
    fs.rmdirSync(DirPath);
  console.log("Logs directory removed.");
} else {
  console.log("No Logs directory found.");
}