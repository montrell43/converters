// server.js
const express = require("express");
const path = require("path");

const app = express();

// Serve static files (HTML, CSS, images)
app.use(express.static(path.join(__dirname)));

// Conversion route
app.get("/api/convert", (req, res) => {
  const { input, type } = req.query;

  if (!input || !type) {
    return res.json({ error: "Missing input or type" });
  }

  let initNum = parseFloat(input);
  let initUnit, returnNum, returnUnit;

  switch (type) {
    case "temperature":
      initUnit = "C";
      returnUnit = "F";
      returnNum = (initNum * 9) / 5 + 32;
      break;

    case "weight":
      initUnit = "kg";
      returnUnit = "lbs";
      returnNum = initNum * 2.205;
      break;

    case "distance":
      initUnit = "km";
      returnUnit = "mi";
      returnNum = initNum / 1.609;
      break;

    default:
      return res.json({ error: "Invalid type" });
  }

  res.json({
    initNum,
    initUnit,
    returnNum: Number(returnNum.toFixed(5)),
    returnUnit,
    string: `${initNum} ${initUnit} converts to ${returnNum.toFixed(
      5
    )} ${returnUnit}`
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
