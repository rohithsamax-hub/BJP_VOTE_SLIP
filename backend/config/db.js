const mysql = require("mysql2");


const db = mysql.createPool({

    host: "localhost",

    user: "root",

    password: "Rohith!25112008",

    database: "tdp_voter_slip",

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});



db.getConnection((err, connection) => {

    if (err) {

        console.log("❌ Database Connection Failed");
        console.log(err);

    } else {

        console.log("✅ MySQL Pool Connected Successfully");

        connection.release();

    }

});



module.exports = db;