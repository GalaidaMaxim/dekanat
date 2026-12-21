const { getStudentByDepartmant } = require("../DBActions");

module.exports = async (event, { depID, level, course }) => {
  const result = await getStudentByDepartmant({
    depID,
    level,
    course,
  });

  return JSON.stringify(result);
};
