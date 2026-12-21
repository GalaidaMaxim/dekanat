const {
  State,
  EducationPlan,
  Subjects,
  Statment,
  Student,
  Students,
} = require("../models");

const updateCount = (statment, students) => {
  if (!statment) {
    return;
  }
  const count = students.filter((student) => {
    const semester = student.subjects.find(
      (item) => item._id.toString() === statment.subject.toString(),
    )?.semesters[statment.semester - 1];

    return semester?.mark || semester?.reDelivery;
  }).length;
  return count;
};

module.exports = async () => {
  // const statments = await Statment.find({});
  // console.log(statments.length);
  // for (let i = 0; i < statments.length; i++) {
  //   const statment = statments[i];
  //   const students = await Students.find({
  //     level: statment.level,
  //     department: statment.department._id,
  //     educationPlan: statment.educationPlan._id,
  //     course: statment.course,
  //     status: "навчається",
  //   });
  //   const count = updateCount(statment, students);
  //   let complitedVar = 0;
  //   if (count === 0) {
  //     complitedVar = 0;
  //   } else if (count === students.length) {
  //     complitedVar = 2;
  //   } else {
  //     complitedVar = 1;
  //   }
  //   statment.complitedVar = complitedVar;
  //   console.log(complitedVar, i);
  //   await statment.save();
  // }
};
