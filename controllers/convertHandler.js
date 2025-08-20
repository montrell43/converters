const units = {
  gal: { returnUnit: "L", factor: 3.78541 },
  l: { returnUnit: "gal", factor: 1 / 3.78541 },
  lbs: { returnUnit: "kg", factor: 0.453592 },
  kg: { returnUnit: "lbs", factor: 1 / 0.453592 },
  mi: { returnUnit: "km", factor: 1.60934 },
  km: { returnUnit: "mi", factor: 1 / 1.60934 }
};

function parseNumber(input) {
  if (!input) return 1;
  const numMatch = input.match(/^[\d/.]+/);
  if (!numMatch) return "invalid number";
  try {
    const evalNum = eval(numMatch[0]);
    return isNaN(evalNum) ? "invalid number" : evalNum;
  } catch {
    return "invalid number";
  }
}

function parseUnit(input) {
  if (!input) return "invalid unit";
  const unitMatch = input.match(/[a-zA-Z]+$/);
  if (!unitMatch) return "invalid unit";
  let unit = unitMatch[0].toLowerCase();
  if (unit === 'l') unit = 'L';
  return units[unit.toLowerCase()] ? unit : "invalid unit";
}

function convert(input) {
  const num = parseNumber(input);
  const initUnit = parseUnit(input);

  if (num === "invalid number" && initUnit === "invalid unit") {
    return "invalid number and unit";
  } else if (num === "invalid number") {
    return "invalid number";
  } else if (initUnit === "invalid unit") {
    return "invalid unit";
  }

  const lowerUnit = initUnit.toLowerCase();
  const factor = units[lowerUnit].factor;
  const returnUnit = units[lowerUnit].returnUnit;
  const returnNum = parseFloat((num * factor).toFixed(5));

  return {
    initNum: num,
    initUnit: initUnit,
    returnNum: returnNum,
    returnUnit: returnUnit,
    string: `${num} ${initUnit} converts to ${returnNum} ${returnUnit}`
  };
}

module.exports = { convert };
