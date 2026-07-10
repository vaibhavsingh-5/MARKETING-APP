import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  TextField,
  Select,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
} from "@mui/material";
import "./Campaigns.css";

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [form, setForm] = useState({
    name: "",
    budget: "",
    platform: "Facebook",
    status: "Active",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = () => {
    axios.get("http://localhost:5000/campaigns")
      .then((res) => setCampaigns(res.data))
      .catch((error) => console.error("Error fetching campaigns:", error));
  };

  const handleSubmit = () => {
    if (!form.name || !form.budget) {
      alert("Please enter all required fields.");
      return;
    }

    const url = editingId
      ? `http://localhost:5000/campaigns/${editingId}`
      : "http://localhost:5000/campaigns";

    const method = editingId ? "put" : "post";

    axios[method](url, form)
      .then(() => {
        fetchCampaigns();
        setEditingId(null);
        setForm({ name: "", budget: "", platform: "Facebook", status: "Active" });
        alert(editingId ? "✅ Campaign updated!" : "✅ Campaign added!");
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Something went wrong. Check the console.");
      });
  };

  const handleEdit = (campaign) => {
    setForm(campaign);
    setEditingId(campaign.id);
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/campaigns/${id}`)
      .then(fetchCampaigns)
      .catch((error) => console.error("Error deleting campaign:", error));
  };

  return (
    <div className="campaign-container">
      <Typography variant="h4" className="title">📢 Manage Campaigns</Typography>

      <Box className="form-container">
        <TextField label="Campaign Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} fullWidth />
        <TextField label="Budget ($)" type="number" value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })} fullWidth />
        <Select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} fullWidth>
          <MenuItem value="Facebook">Facebook</MenuItem>
          <MenuItem value="Google">Google</MenuItem>
          <MenuItem value="Instagram">Instagram</MenuItem>
          <MenuItem value="LinkedIn">LinkedIn</MenuItem>
          <MenuItem value="Twitter">Twitter</MenuItem>
        </Select>
        <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} fullWidth>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Paused">Paused</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </Select>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          {editingId ? "Update Campaign" : "Add Campaign"}
        </Button>
      </Box>

      <Typography variant="h5" className="title">📊 Existing Campaigns</Typography>
      <Grid container spacing={3}>
        {campaigns.map((c) => (
          <Grid item xs={12} md={6} lg={4} key={c.id}>
            <Card className="campaign-card">
              <CardContent>
                <Typography variant="h6">{c.name}</Typography>
                <p><strong>Budget:</strong> ${c.budget}</p>
                <p><strong>Platform:</strong> {c.platform}</p>
                <p><strong>Status:</strong> {c.status}</p>
                <div className="button-group">
                  <Button variant="contained" color="secondary" onClick={() => handleEdit(c)}>Edit</Button>
                  <Button variant="contained" color="error" onClick={() => handleDelete(c.id)}>Delete</Button>
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Campaigns;