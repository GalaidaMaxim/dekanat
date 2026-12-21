export const getColor = (compliteVar) => {
  if (compliteVar === 0) {
    return "white";
  } else if (compliteVar === 1) {
    return "#fffc64";
  } else if (compliteVar === 2 || compliteVar === 3) {
    return "#318526";
  } else if (compliteVar === 3) {
    return "#264c85";
  }
};

export const getFontColor = (compliteVar) => {
  if (compliteVar === 0 || compliteVar === 1) {
    return "black";
  } else if (compliteVar === 2 || compliteVar === 3) {
    return "#ffffff";
  }
};
