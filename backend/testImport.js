const readPDF = require("./parser/pdfParser");
const extractVoters = require("./parser/voterExtractor");

async function test(){

    const filePath = "./uploads/Raghudevapuram NEW.pdf";

    const text = await readPDF(filePath);


    let index = text.indexOf("దుర");

    console.log("========== DURGA RAW TEXT ==========");

    console.log(
        text.substring(index, index + 300)
    );

    console.log("====================================");


    const voters = extractVoters(text);


    console.log("========== VOTERS ==========");

    console.log(voters.slice(0,5));

}

test();