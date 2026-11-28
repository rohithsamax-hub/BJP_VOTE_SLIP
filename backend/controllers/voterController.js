const voterModel = require("../models/voterModel");


const searchVoter = async (req, res) => {

    try {

        const epic = req.params.epic;


        const voter = await voterModel.searchVoter(epic);



        if (!voter) {

            return res.status(404).json({

                success:false,
                message:"Voter not found"

            });

        }


        res.json({

            success:true,
            data:voter

        });



    } catch(error) {


        console.log(error);


        res.status(500).json({

            success:false,
            message:"Server error"

        });


    }

};


module.exports = {
    searchVoter
};