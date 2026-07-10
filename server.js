require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "vaibhav@123",
    database: "vaibhdb"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        process.exit(1);
    }
    console.log("✅ MySQL Connected...");
});

// Create Table (Run only once)
db.query(`CREATE TABLE IF NOT EXISTS campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    budget FLOAT NOT NULL,
    platform VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL
)`, (err) => {
    if (err) throw err;
    console.log("✅ Campaigns table ensured.");
});

// Fetch All Campaigns
app.get("/campaigns", (req, res) => {
    db.query("SELECT * FROM campaigns", (err, results) => {
        if (err) {
            console.error("Error fetching campaigns:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json(results);
    });
});

// Add Campaign
app.post("/campaigns", (req, res) => {
    const { name, budget, platform, status } = req.body;
    if (!name || !budget || !platform || !status) {
        return res.status(400).json({ error: "All fields are required" });
    }

    db.query(
        "INSERT INTO campaigns (name, budget, platform, status) VALUES (?, ?, ?, ?)",
        [name, budget, platform, status],
        (err, result) => {
            if (err) {
                console.error("Error adding campaign:", err);
                return res.status(500).json({ error: "Database error" });
            }
            res.json({ message: "✅ Campaign added!", id: result.insertId });
        }
    );
});

// Update Campaign
app.put("/campaigns/:id", (req, res) => {
    const { name, budget, platform, status } = req.body;
    const { id } = req.params;

    db.query(
        "UPDATE campaigns SET name=?, budget=?, platform=?, status=? WHERE id=?",
        [name, budget, platform, status, id],
        (err) => {
            if (err) {
                console.error("Error updating campaign:", err);
                return res.status(500).json({ error: "Database error" });
            }
            res.json({ message: "✅ Campaign updated!" });
        }
    );
});

// Delete Campaign
app.delete("/campaigns/:id", (req, res) => {
    db.query("DELETE FROM campaigns WHERE id = ?", [req.params.id], (err) => {
        if (err) {
            console.error("Error deleting campaign:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json({ message: "✅ Campaign deleted!" });
    });
});

// Start Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
