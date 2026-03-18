const { ensurePositiveInt } = require(`./sanitize/ensurePositiveInt`);

function ensure_positive_int(num) {
    return ensurePositiveInt(num);
}

module.exports = { ensure_positive_int };