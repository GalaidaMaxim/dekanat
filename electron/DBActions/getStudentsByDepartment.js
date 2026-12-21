const { Students } = require("../models");

module.exports = async ({ depID, level, course }) => {
  console.log(course);

  try {
    const result = await Students.find({
      department: depID,
      level: level,
      status: "навчається",
      ...(course && course !== "Всі" && { course }),
    });
    return result;
  } catch (err) {
    return null;
  }
};
