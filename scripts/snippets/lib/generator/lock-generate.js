"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lockGenerate = void 0;
const fs = require("fs-extra");
function lockGenerate(data, params) {
    const { outDir, fileName } = params;
    return new Promise((resolve, reject) => {
        fs.outputJson(`${outDir}/${fileName}-lock.json`, data, { spaces: 2 }, err => {
            if (err) {
                reject(err);
            }
            console.log(`Generate ${fileName}-lock.json success!`);
            resolve();
        });
    });
}
exports.lockGenerate = lockGenerate;
;
//# sourceMappingURL=lock-generate.js.map