function isPerfectSquare(value) {
  const root = Math.sqrt(value);
  return root === Math.floor(root);
}

module.exports = { isPerfectSquare };