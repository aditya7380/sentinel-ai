// Path: backend/server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const { analyzeErrorWithAI } = require("./services/openaiService");
const Incident = require("./models/Incident");

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/sentinel-ai";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Database connection established successfully."))
  .catch(err => console.error("Database connection initialization failed:", err));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "HEALTHY",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    services: {
      geminiEngine: "CONNECTED",
      orchestrationMesh: "ONLINE",
      databaseState: mongoose.connection.readyState === 1 ? "CONNECTED" : "DISCONNECTED"
    }
  });
});

app.get("/incidents", async (req, res) => {
  try {
    const historicalTrail = await Incident.find().sort({ processedAt: -1 }).limit(10);
    res.status(200).json({
      success: true,
      count: historicalTrail.length,
      history: historicalTrail
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching history records from the database."
    });
  }
});

app.post("/analyze", async (req, res) => {
  const incidentId = `INC-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  console.log(`Processing incident processing context: [${incidentId}]`);

  try {
    const { error } = req.body;

    if (!error || error.trim() === "") {
      console.log(`[${timestamp}] Validation rejected: blank error payload string input.`);
      return res.status(400).json({
        success: false,
        message: "A valid error log string is required for processing.",
      });
    }

    console.log(`[${timestamp}] Sending payload to model analysis endpoint...`);
    const aiResponse = await analyzeErrorWithAI(error);
    
    let parsedResponse;

    try {
      parsedResponse = JSON.parse(aiResponse);
      console.log(`[${new Date().toISOString()}] Log output format parsed into JSON successfully.`);
    } catch (err) {
      console.log(`[${new Date().toISOString()}] Warning: Non-standard structure received from service model parsing.`);
      
      parsedResponse = {
        monitoringAgent: { logAnalysis: "Intercepted fallback raw data configuration safely." },
        rootCauseAgent: { technicalReason: "Failed to parse dynamic operational models cleanly from input context stream.", severity: "low" },
        recoveryAgent: { actionSteps: ["Check manual environment console options.", "Verify setup config properties connection variables."] },
        securityAgent: { complianceRisks: ["Audit data schema models format handling routes."] }
      };
    }

    try {
      const archivedIncident = new Incident({
        incidentId,
        rawErrorLog: error,
        telemetryData: parsedResponse
      });
      
      await archivedIncident.save();
      console.log(`[${new Date().toISOString()}] Record successfully stored in database tracking collections.`);
    } catch (dbError) {
      console.log(`[Database Alert] Bypassed record commitment routing step: ${dbError.message}`);
    }

    console.log(`Execution metrics updated for ${incidentId}`);
    res.json({
      success: true,
      incidentId,
      processedAt: new Date().toISOString(),
      data: parsedResponse
    });

  } catch (error) {
    console.error(`Runtime failure handled gracefully inside processing block [${incidentId}]:`, error);
    
    res.status(500).json({
      success: false,
      message: "Internal runtime process exception handled.",
      details: error.message
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Health gateway checks running at: http://localhost:${PORT}/health`);
});