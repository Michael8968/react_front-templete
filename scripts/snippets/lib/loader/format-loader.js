"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatLoader = void 0;
function formatLoader(options = {}, content = {}) {
    const result = {};
    Object.keys(content).forEach(key => {
        const item = content[key];
        const { regexp, replacement = '' } = options;
        const reg = new RegExp(regexp);
        Object.keys(item).forEach(subItem => {
            item[subItem].url = key;
            item[subItem].formatUrl = key.replace(reg, replacement);
        });
        result[key] = item;
    });
    return result;
}
exports.formatLoader = formatLoader;
;
//# sourceMappingURL=format-loader.js.map