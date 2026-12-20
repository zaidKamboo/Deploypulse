const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const {
    createIncident,
    getIncidents,
    updateIncident
} = require("../controllers/incident.controller");

router.use(protect);

router.route("/")
    .post(createIncident)
    .get(getIncidents);

router.patch("/:id", updateIncident);

module.exports = router;