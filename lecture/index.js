const fs = require('fs')

console.log("1");
console.log("2");

// fs.readFile('test.txt' , 'utf-8' , (error , data) => {
//     if(error) throw error
//     console.log("Read Async");
// })

// fs.readFileSync('test.txt' , 'utf-8')


// fs.writeFile('test1.txt' , 'Hello i am Back-End Developer' , (error) => {
//     if(error) throw error
//     console.log("Write Async");
// })

// fs.writeFileSync('test2.txt', 'Hello My Name Is Dharm')


// fs.appendFile('test.txt' , 'Hello I Am Developer' , (error) => {
//     if(error) throw error
// })

// fs.appendFileSync('test.txt' , 'My Name Is Dharm')


// fs.unlink('test1.txt' , (error) => {
//     if(error) throw error
//     console.log("Unlink Async");
// })

fs.unlinkSync('test2.txt')


console.log("3");
console.log("4");