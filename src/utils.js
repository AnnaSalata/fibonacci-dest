package utils;

function isNonNegativeInteger(value) {
    return typeof value === 'number' && value >= 0 && Number.isInteger(value);
}