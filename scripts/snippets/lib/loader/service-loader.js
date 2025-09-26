"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceLoader = void 0;
function serviceLoader(options = {}, content) {
    const result = {};
    Object.keys(content).forEach(key => {
        const fileName = key.split('/')[0];
        if (!result[fileName]) {
            result[fileName] = [];
        }
        result[fileName].push(content[key]);
    });
    return result;
}
exports.serviceLoader = serviceLoader;
;
//# sourceMappingURL=service-loader.js.map