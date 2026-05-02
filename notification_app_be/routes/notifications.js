const express = require("express");
const router = express.Router();
const { getNotifications } = require("../services/notificationService");

router.get("/", async (req, res) => {
    const data = await getNotifications(req.query);
    res.json(data);
});

module.exports = router;