const express = require("express");
const reviewController = require("../controllers/reviewCodeController");

const router = express.Router();


router.post("/get-response", reviewController);


module.exports = router;