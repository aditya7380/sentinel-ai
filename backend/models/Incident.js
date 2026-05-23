const mongoose = require("mongoose");

const IncidentSchema = new mongoose.Schema({
  incidentId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  rawErrorLog: { 
    type: String, 
    required: true 
  },
  processedAt: { 
    type: Date, 
    default: Date.now 
  },
  telemetryData: {
    monitoringAgent: {
      logAnalysis: String
    },
    rootCauseAgent: {
      technicalReason: String,
      severity: String
    },
    recoveryAgent: {
      actionSteps: [String]
    },
    securityAgent: {
      complianceRisks: [String]
    }
  }
});

module.exports = mongoose.model("Incident", IncidentSchema);