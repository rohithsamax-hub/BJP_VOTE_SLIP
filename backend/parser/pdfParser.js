const fs = require("fs");
const { PDFParse } = require("pdf-parse");


async function readPDF(filePath) {

    const dataBuffer = fs.readFileSync(filePath);


    const parser = new PDFParse({
        data: dataBuffer
    });


    const result = await parser.getText();


    console.log("RAW TEXT SAMPLE:");
    console.log(result.text.substring(0,5000));


    return result.text;

}


module.exports = readPDF;