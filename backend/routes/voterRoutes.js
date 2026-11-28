const express = require("express");

const router = express.Router();

const voterController = require("../controllers/voterController");



router.get(
    "/search/:epic",
    voterController.searchVoter
);



module.exports = router;