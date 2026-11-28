const path = require("path");

const readPDF = require("../parser/pdfParser");
const extractVoters = require("../parser/voterExtractor");
const { insertVoter } = require("../models/importModel");



const pdfPath = path.join(
    __dirname,
    "../uploads/Raghudevapuram NEW.pdf"
);



async function importPDF(){


    try{


        console.log("================================");
        console.log("Starting PDF Import");
        console.log("File:", pdfPath);
        console.log("================================");



        // Read PDF

        const text = await readPDF(pdfPath);



        console.log("PDF text extracted");



        console.log("--------------------------------");
        console.log("PDF Preview");
        console.log("--------------------------------");


        console.log(
            text.substring(3000,8000)
        );



        // Extract voters

        const voters = extractVoters(text);
        console.log("TOTAL VOTERS:", voters.length);





        console.log("--------------------------------");
        console.log(
            "Total voters found:",
            voters.length
        );
        console.log("--------------------------------");



        let inserted = 0;



        for(const voter of voters){


            try{


                await insertVoter(voter);


                inserted++;


                if(inserted % 100 === 0){

                    console.log(
                        "Inserted:",
                        inserted
                    );

                }


            }
            catch(error){


                console.log(
                    "Skipped:",
                    error.message
                );


            }


        }



        console.log("================================");
        console.log("IMPORT COMPLETE");
        console.log("Inserted:", inserted);
        console.log("================================");



        process.exit();



    }
    catch(error){


        console.log(error);

        process.exit(1);


    }


}



importPDF();