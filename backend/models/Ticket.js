const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 5
  },

  description: {
    type: String,
    required: true
  },

  priority: {
    type: String,
    required: true,
    enum: ["Low", "Medium", "High"]
  },

  status: {
    type: String,
    enum: ["Open", "In Progress", "Closed"],
    default: "Open"
  },

  assignedTo: {
    type: String,
    required: false
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Ticket", ticketSchema);