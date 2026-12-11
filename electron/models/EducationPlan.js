const { Schema, model } = require("mongoose");

const EducationPlan = new Schema({
  name: {
    type: String,
    require: true,
  },
  level: {
    type: String,
    enum: ["бакалавр", "магістр", "молодший бакалавр", "аспірант"],
    default: "бакалавр",
  },
  credits: {
    type: Number,
    default: 0,
  },
});

module.exports = model("educationPlan", EducationPlan);
