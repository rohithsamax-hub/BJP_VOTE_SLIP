const mysql = require("mysql2");


const db = mysql.createConnection({

    host: "gondola.proxy.rlwy.net",

    user: "root",

    password: "skWMyLOLcdlJIqXlPSSSFvtqTXvNLNrr",

    database: "railway",

    port : 42902

});



db.connect((err) => {

    if (err) {

        console.log("❌ Database Connection Failed");

    } else {

        console.log("✅ MySQL Connection Established Successfully");

    }

});



module.exports = db;