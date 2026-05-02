const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");


const app = express();
app.use(cors());

function getPriority(type) {
  if (type === "Placement") return 3;
  if (type === "Result") return 2;
  return 1;
}

app.get("/notifications", async (req, res) => {
  try {
    let notifications = [];

    try {
      const response = await fetch("http://20.244.56.144/evaluation-service/notifications");
      const data = await response.json();
      notifications = data.notifications || [];
    } catch {
      console.log("Using fallback data...");
    }

    // fallback
    if (notifications.length === 0) {
      notifications = [
        { ID: 1, Type: "Placement", Message: "Google hired students", Timestamp: "2026-04-22 17:51:06", read: false },
        { ID: 2, Type: "Result", Message: "Exam results released", Timestamp: "2026-04-22 17:50:30", read: true },
        { ID: 3, Type: "Event", Message: "Hackathon announced", Timestamp: "2026-04-22 17:49:00", read: false }
      ];
    }

    // 🔹 Query params
    const { page = 1, limit = 10, type } = req.query;

    // 🔹 Filter
    if (type) {
      notifications = notifications.filter(n => n.Type === type);
    }

    // 🔹 Sort
    notifications.sort((a, b) => {
      let p = getPriority(b.Type) - getPriority(a.Type);
      if (p !== 0) return p;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    // 🔹 Pagination
    const start = (page - 1) * limit;
    const paginated = notifications.slice(start, start + Number(limit));

    res.json({
      total: notifications.length,
      page: Number(page),
      limit: Number(limit),
      notifications: paginated
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));