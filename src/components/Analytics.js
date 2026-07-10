import React from "react";
import { Bar, Line } from "react-chartjs-2";
import { Card, CardContent, Typography, Grid } from "@mui/material";
import "./Analytics.css";

// Sample Data
const barData = {
  labels: ["Facebook", "Google", "Instagram", "LinkedIn"],
  datasets: [
    {
      label: "Campaign Performance",
      data: [200, 150, 300, 180],
      backgroundColor: ["blue", "red", "purple", "green"],
      borderColor: ["darkblue", "darkred", "darkviolet", "darkgreen"],
      borderWidth: 1,
    },
  ],
};

const lineData = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  datasets: [
    {
      label: "Engagement Growth",
      data: [500, 700, 1200, 1600],
      borderColor: "orange",
      backgroundColor: "rgba(255,165,0,0.5)",
      fill: true,
    },
  ],
};

const Analytics = () => {
  return (
    <div className="analytics-container">
      <Typography variant="h4" className="title">
        📊 Performance Analytics
      </Typography>

      <Grid container spacing={3}>
        {/* Campaign Performance */}
        <Grid item xs={12} md={6}>
          <Card className="chart-card">
            <CardContent>
              <Typography variant="h6">Campaign Performance</Typography>
              <Bar data={barData} />
            </CardContent>
          </Card>
        </Grid>

        {/* Engagement Growth */}
        <Grid item xs={12} md={6}>
          <Card className="chart-card">
            <CardContent>
              <Typography variant="h6">Engagement Growth</Typography>
              <Line data={lineData} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Summary Section */}
      <div className="summary">
        <Typography variant="h5">📈 Key Metrics</Typography>
        <div className="metrics">
          <div className="metric">
            <h3>🔹 Total Clicks</h3>
            <p>8,500</p>
          </div>
          <div className="metric">
            <h3>🔹 Conversion Rate</h3>
            <p>3.2%</p>
          </div>
          <div className="metric">
            <h3>🔹 ROI</h3>
            <p>250%</p>
          </div>
          <div className="metric">
            <h3>🔹 Ad Spend</h3>
            <p>$12,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
