const chai = require('chai');
const assert = chai.assert;
const convertHandler = require('../controllers/convertHandler');

suite('Unit Tests', function() {
  test('Whole number input', function() {
    assert.equal(convertHandler.convert("32L").initNum, 32);
  });

  test('Decimal input', function() {
    assert.equal(convertHandler.convert("3.1kg").initNum, 3.1);
  });

  test('Fractional input', function() {
    assert.equal(convertHandler.convert("1/2mi").initNum, 0.5);
  });

  test('Fractional input with decimal', function() {
    assert.approximately(convertHandler.convert("2.5/5kg").initNum, 0.5, 0.0001);
  });

  test('Invalid number', function() {
    assert.equal(convertHandler.convert("3/7.2/4kg"), "invalid number");
  });

  test('Invalid unit', function() {
    assert.equal(convertHandler.convert("32g"), "invalid unit");
  });

  test('Invalid number and unit', function() {
    assert.equal(convertHandler.convert("3/7.2/4kilomegagram"), "invalid number and unit");
  });

  test('No number defaults to 1', function() {
    assert.equal(convertHandler.convert("kg").initNum, 1);
  });
});
