const express = require("express");
const cors = require("cors");
const path = require("path");

const importRoutes = require("./routes/importRoutes");
const voterRoutes = require("./routes/voterRoutes");

require("./config/db");


const app = express();


// Middleware first
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));



// Routes after middleware
app.use("/api/import", importRoutes);

app.use("/api/voters", voterRoutes);



// Static files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);



app.get("/", (req, res) => {

    res.json({

        success: true,
        message: "TDP Voter Slip API Running"

    });

});



const PORT = 5000;


app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});