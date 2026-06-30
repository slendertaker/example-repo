const fs = require('fs/promises');
module.exports = async function readConfig(path) {
const raw = fs.readFile(path, 'utf8');
return JSON.parse(raw);
};
