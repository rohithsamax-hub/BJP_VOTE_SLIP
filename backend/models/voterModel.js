const db = require("../config/db");


const searchVoter = (epic) => {

    return new Promise((resolve, reject) => {


        const query = `
            SELECT *
            FROM voters
            WHERE epic = ?
        `;


        db.query(
            query,
            [epic],
            (error, results) => {


                if (error) {

                    reject(error);

                } else {

                    resolve(results[0]);

                }

            }
        );


    });

};



module.exports = {
    searchVoter
};