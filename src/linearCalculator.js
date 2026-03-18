function linearCalculator(x, m, b) {
    if (!Number.isFinite(x) || !Number.isFinite(m) || !Number.isFinite(b)) {
        return NaN;
    }
    return m * x + b;
}

module.exports = { linearCalculator };