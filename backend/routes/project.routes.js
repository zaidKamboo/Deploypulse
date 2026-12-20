const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const {
    createProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject
} = require("../controllers/project.controller");

router.use(protect);

router.route("/")
    .post(createProject)
    .get(getProjects);

router.route("/:id")
    .get(getProject)
    .put(updateProject)
    .delete(deleteProject);

module.exports = router;