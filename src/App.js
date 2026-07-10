import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Container, AppBar, Toolbar, Typography, Box, CssBaseline } from "@mui/material";
import Campaigns from "./components/Campaigns";
import Analytics from "./components/Analytics";
import "./App.css";

function App() {
  return (
    <Router>
      <CssBaseline />
      <AppBar position="fixed">
        <Toolbar className="toolbar">
          <Typography variant="h5" className="logo">
            📊 Marketing Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Box className="sidebar">
        <nav>
          <ul>
            <li>
              <Link to="/">📢 Campaigns</Link>
            </li>
            <li>
              <Link to="/analytics">📈 Analytics</Link>
            </li>
          </ul>
        </nav>
      </Box>

      <Container className="content">
        <Routes>
          <Route path="/" element={<Campaigns />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;