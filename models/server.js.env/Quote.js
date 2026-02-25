const mongoose = require("mongoose");

const QuoteSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true },
    clientPhone: { type: String, required: true },
    clientEmail: { type: String, default: "-" },

    projectLocation: { type: String, required: true },
    propertyType: { type: String, required: true },
    bhk: { type: String, required: true },
    stage: { type: String, required: true },

    dateDiscuss: { type: String, required: true },
    timeCall: { type: String, required: true },

    style: { type: String, required: true },
    budget: { type: String, required: true },
    timeline: { type: String, required: true },

    rooms: { type: [String], default: [] },

    mustHave: { type: String, default: "-" },
    reference: { type: String, default: "-" },
    notes: { type: String, default: "-" },

    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

module.exports = mongoose.model("Quote", QuoteSchema);
