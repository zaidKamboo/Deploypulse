const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const {
    createDeployment,
    getDeployments,
    updateDeployment
} = require("../controllers/deployment.controller");

router.use(protect);

router.route("/")
    .post(createDeployment)
    .get(getDeployments);

router.patch("/:id", updateDeployment);

module.exports = router;