const db = require("../config/db");


const insertVoter = (voter) => {

    return new Promise((resolve, reject) => {


        const query = `
            INSERT INTO voters
            (
                epic,
                serial_no,
                name,
                father_name,
                house_no,
                age,
                gender,
                booth_no,
                polling_station
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;


        db.query(
            query,
            [
                voter.epic,
                voter.serial_no,
                voter.name,
                voter.father_name,
                voter.house_no,
                voter.age,
                voter.gender,
                voter.booth_no,
                voter.polling_station
            ],
            (error, result)=>{


                if(error){

                    reject(error);

                }
                else{

                    resolve(result);

                }


            }
        );


    });

};


module.exports = {
    insertVoter
};