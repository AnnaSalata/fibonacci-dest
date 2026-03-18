const { ensurePositiveInt } = require('./sanitize/ensurePositiveInt');

function is_square(value) {
    const sanitized = ensurePositiveInt(value);
    const root = Math.sqrt(sanitized);
    const rounded = parseInt(root + 0.5, 10);
    return rounded * rounded === sanitized;
}

module.exports = { is_square };