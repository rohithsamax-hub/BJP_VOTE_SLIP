const express = require("express");
const multer = require("multer");
const path = require("path");

const readPDF = require("../parser/pdfParser");
const extractVoters = require("../parser/voterExtractor");
const { insertVoter } = require("../models/importModel");

const router = express.Router();



const storage = multer.diskStorage({

    destination: function(req, file, cb) {

        cb(null, "uploads/");

    },


    filename: function(req, file, cb) {

        cb(null, Date.now() + path.extname(file.originalname));

    }

});



const upload = multer({
    storage: storage
});





router.post("/pdf", upload.single("pdf"), async (req, res) => {


    try {


        if (!req.file) {


            return res.status(400).json({

                success: false,
                message: "No PDF uploaded"

            });


        }



        console.log("--------------------------------");
        console.log("PDF received:", req.file.filename);
        console.log("--------------------------------");



        // Read PDF

        const text = await readPDF(req.file.path);



        console.log("PDF text extracted");



        // DEBUG: show PDF content

        console.log("--------------------------------");
        console.log("PDF PREVIEW");
        console.log("--------------------------------");

        console.log(
            text.substring(0, 3000)
        );

        console.log("--------------------------------");



        // Extract voters

        const voters = extractVoters(text);



        console.log(
            "Extracted voters:",
            voters.length
        );



        let inserted = 0;



        // Insert into database

        for (const voter of voters) {


            try {


                await insertVoter(voter);

                inserted++;


            }
            catch(error) {


                console.log(
                    "Insert skipped:",
                    error.message
                );


            }


        }



        res.json({

            success:true,

            message:"PDF imported successfully",

            extracted:voters.length,

            inserted:inserted

        });



    }
    catch(error) {


        console.log(error);



        res.status(500).json({

            success:false,

            message:"Import failed"

        });


    }


});





module.exports = router;