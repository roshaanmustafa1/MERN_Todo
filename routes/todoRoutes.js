const express = require("express");
const testController = require("../controllers/todoController");
const router = express.Router();


// Routes
router.get("/", testController)


module.exports = router;