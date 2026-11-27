const PizZip = require("pizzip");
const Docxtemplater = require("docxtemplater");
const { Subjects, Departments, Facultet } = require("../models");
const { intToABC, intToNational } = require("../service/formulas");
const { abreviaturizer } = require("../service");

const fs = require("fs");
const path = require("path");

function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const deleteInfoInBraces = (line = "") => {
  if (line.includes("(") && line.includes(")")) {
    const start = line.indexOf("(");
    const end = line.indexOf(")");

    const result = line.slice(0, start) + line.slice(end + 1);

    return deleteInfoInBraces(result);
  }

  return line;
};
function deleteSpecialSymbols(line = "") {
  let arr = line.split("");
  arr = arr.filter((item) => item !== "/" && item !== "*");
  return arr.join("");
}

module.exports = async (
  event,
  {
    subject,
    students,
    OOP,
    OS,
    c,
    S,
    teacher = "",
    decan = "",
    filePath = "output.docx",
    facultet,
    number,
    year,
    remoteType,
  },
) => {
  // Load the docx file as binary content
  console.log("Here0");

  const content = fs.readFileSync(
    path.resolve(__dirname, "templates", "statmenTemplate.docx"),
    "binary",
  );

  const contentColedge = fs.readFileSync(
    path.resolve(__dirname, "templates", "statmentTemplateColdge.docx"),
    "binary",
  );

  console.log("Here1");

  const fc =
    OS !== "молодший бакалавр"
      ? (await Facultet.findById(facultet)).name.toUpperCase()
      : "";
  const rtp =
    remoteType === "online" ? "ЗАОЧНЕ ВІДДІЛЕННЯ" : "ДЕННЕ ВІДДІЛЕННЯ";
  OOP = await Departments.findById(OOP);
  OOP = OOP.fullName || OOP.name;
  OOP = capitalizeFirstLetter(OOP);
  subject = await Subjects.findById(subject);

  let formControl = "";
  switch (subject.semesters[S - 1].assessmentType) {
    case 1:
      formControl = "залік";
      break;
    case 2:
      formControl = "диф-залік";
      break;
    case 3:
      formControl = "іспит";
      break;
    case 4:
      formControl = "підсумкова оцінка";
      break;
  }

  const zip = new PizZip(OS === "молодший бакалавр" ? contentColedge : content);
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
  });

  console.log("Here2");

  students = students.map((item, index) => {
    if (item.foreigner) {
      return {
        name: `${item.sername}`,
        s: index + 1,
      };
    }
    let mark = item.subjects.find((sb) => sb._id === subject._id.toString())
      .semesters[S - 1].mark;
    let national;
    let ECTS;
    if (formControl === "залік") {
      national = "";
      ECTS = "";
      mark = mark === "Незараховано" ? "Не зараховано" : mark; //це костиль
    } else {
      national = intToNational(Number.parseInt(mark), OS);
      ECTS = intToABC(Number.parseInt(mark));
    }
    if (!mark) {
      mark = "";
    }
    return {
      national,
      ECTS,
      mark,
      name: `${item.sername} ${item.name.charAt(0)}. ${item.secondName.charAt(
        0,
      )}.`,
      s: index + 1,
    };
  });

  console.log("Here3");

  doc.render({
    OS,
    m: students,
    decan,
    OOP,
    c,
    S: S % 2 === 0 ? "II" : "I",
    controlForm: formControl,
    teacher,
    decan,
    SUBJECT: subject.name,
    rtp,
    fc,
    num: number,
    year,
  });

  const buf = doc.getZip().generate({
    type: "nodebuffer",
    // compression: DEFLATE adds a compression step.
    // For a 50MB output document, expect 500ms additional CPU time
    compression: "DEFLATE",
  });
  subject.name = deleteInfoInBraces(subject.name);
  if (subject.name.split(" ").length > 2) {
    subject.name = abreviaturizer(subject.name);
  }
  const fileName = `${number} ${subject.name} ${new Date(Date.now()).getFullYear()}.docx`;
  // buf is a nodejs Buffer, you can either write it to a
  // file or res.send it with express for example.
  // console.log(fileName);

  fs.writeFileSync(path.resolve(filePath, deleteSpecialSymbols(fileName)), buf);
};
