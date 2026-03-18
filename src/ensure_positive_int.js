function ensure_positive_int(num) {
  const converted = Number(num);
  if (Number.isNaN(converted)) {
    throw new Error('Could not interpret your input as an integer');
  }
  const val = Math.trunc(converted);
  if (val < 0) {
    throw new Error(`${num} is not positive.`);
  }
  return val;
}

module.exports = { ensure_positive_int };