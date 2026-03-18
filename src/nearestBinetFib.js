const _PHI = (1 + Math.sqrt(5)) / 2;
function PHI() {
    return _PHI;
}
const _PSI = (1 - Math.sqrt(5)) / 2;
function PSI() {
    return _PSI;
}
function ensurePositiveInt(value) {
    const num = Number(value);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num < 0) {
        throw new RangeError("Input must be a non‑negative integer");
    }
    return num;
}
function isPerfectSquare(num) {
    const root = Math.sqrt(num);
    const EPSILON = 1e-10;
    return Number.isInteger(root) || Math.abs(root - Math.round(root)) < EPSILON;
}
function f_Binet(nth) {
    const n = ensurePositiveInt(nth);
    if (n === 0) {
        throw new Error("Zero is not a valid index for f_Binet – the sequence is 1‑based");
    }
    if (n === 1) {
        return 0;
    }
    const k = n - 1;
    const phi = PHI();
    const psi = PSI();
    const phiPow = Math.pow(phi, k);
    const psiPow = Math.pow(psi, k);
    const raw = (phiPow - psiPow) / Math.sqrt(5);
    return Math.round(raw);
}
function n_Binet(x) {
    const val = ensurePositiveInt(x);
    if (val === 0) {
        return [0];
    }
    const sqrt5 = Math.sqrt(5);
    const kRaw = Math.log(val * sqrt5 + 0.5) / Math.log(PHI());
    const kRound = Math.round(kRaw);
    const fibAtRound = f_Binet(kRound + 1);
    if (fibAtRound === val) {
        return [kRound];
    }
    const kMinus = Math.floor(kRaw);
    const kPlus = Math.ceil(kRaw);
    return [kPlus, kMinus];
}
function nearest_Binet_fib(x) {
    const val = ensurePositiveInt(x);
    if (val === 0) {
        return 0;
    }
    const candidates = n_Binet(val);
    if (candidates.length === 1) {
        return f_Binet(Math.round(candidates[0]) + 1);
    }
    const kPlus = Math.round(candidates[0]);
    const kMinus = Math.round(candidates[1]);
    const fibPlus = f_Binet(kPlus + 1);
    const fibMinus = f_Binet(kMinus + 1);
    const diffPlus = Math.abs(fibPlus - val);
    const diffMinus = Math.abs(fibMinus - val);
    if (diffPlus < diffMinus) {
        return fibPlus;
    }
    return fibMinus;
}
module.exports = {
    PHI,
    PSI,
    ensurePositiveInt,
    f_Binet,
    n_Binet,
    nearest_Binet_fib
};