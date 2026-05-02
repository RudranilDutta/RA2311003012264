import { useEffect, useState } from "react";
import {
  Container, Typography, Card, CardContent,
  Select, MenuItem, Grid, Chip, Button
} from "@mui/material";

function getPriority(type) {
  if (type === "Placement") return 3;
  if (type === "Result") return 2;
  return 1;
}

function getColor(type) {
  if (type === "Placement") return "success";
  if (type === "Result") return "warning";
  return "primary";
}

// 🔥 normalize data (IMPORTANT FIX)
function normalize(n) {
  return {
    ID: n.ID || n.id || Math.random(),
    Type: n.Type || n.type || "Event",
    Message: n.Message || n.message || "No message",
    Timestamp: n.Timestamp || n.timestamp || new Date().toISOString(),
    read: n.read || false
  };
}

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let url = `http://localhost:5000/notifications?page=${page}&limit=6`;

    if (filter !== "All") {
      url += `&type=${filter}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        const list = (data.notifications || []).map(normalize);
        setNotifications(list);
      })
      .catch(err => console.log("Fetch error:", err));
  }, [filter, page]);

  const toggleRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.ID === id ? { ...n, read: !n.read } : n)
    );
  };

  const topNotifications = [...notifications]
    .sort((a, b) => {
      let p = getPriority(b.Type) - getPriority(a.Type);
      if (p !== 0) return p;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 3 }}>
        Notification System
      </Typography>

      <Select
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          setPage(1);
        }}
        sx={{ mt: 2 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
      </Select>

      <Typography variant="h5" sx={{ mt: 4 }}>
        Top Priority Notifications
      </Typography>

      <Grid container spacing={2}>
        {topNotifications.map(n => (
          <Grid item xs={12} md={6} key={n.ID}>
            <Card sx={{ background: n.read ? "#eee" : "#fff" }}>
              <CardContent>
                <Chip label={n.Type} color={getColor(n.Type)} />
                <Typography>{n.Message}</Typography>
                <Typography variant="caption">{n.Timestamp}</Typography>
                <br />
                <Button onClick={() => toggleRead(n.ID)}>
                  Mark {n.read ? "Unread" : "Read"}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" sx={{ mt: 4 }}>
        All Notifications
      </Typography>

      <Grid container spacing={2}>
        {notifications.map(n => (
          <Grid item xs={12} md={6} key={n.ID}>
            <Card sx={{ background: n.read ? "#eee" : "#fff" }}>
              <CardContent>
                <Chip label={n.Type} color={getColor(n.Type)} />
                <Typography>{n.Message}</Typography>
                <Typography variant="caption">{n.Timestamp}</Typography>
                <br />
                <Button onClick={() => toggleRead(n.ID)}>
                  Mark {n.read ? "Unread" : "Read"}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <div style={{ marginTop: 20 }}>
        <Button onClick={() => setPage(p => Math.max(p - 1, 1))}>Prev</Button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <Button onClick={() => setPage(p => p + 1)}>Next</Button>
      </div>
    </Container>
  );
}

export default App;