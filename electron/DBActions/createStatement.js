const { Statment } = require("../models");

module.exports = async ({ data }) => {
  try {
    const statment = await Statment.create(data);
    if (!statment) {
      return false;
    }
    return statment;
  } catch (err) {
    console.log(err);

    return false;
  }
};
