"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loader = void 0;
const path = require("path");
const lang_1 = require("./util/lang");
function loader(loaders, content) {
    return new Promise(resolve => {
        if (!loaders.length) {
            resolve(content);
            return;
        }
        let loaderFunctions = [];
        loaders.forEach(item => {
            let loaderName = '';
            let options = {};
            if (lang_1.isObject(item)) {
                loaderName = item.loader;
                options = item.options;
            }
            else {
                loaderName = item;
            }
            const loader = require(path.join(__dirname, `./loader/${loaderName}`));
            const key = Object.keys(loader)[0];
            loaderFunctions.push(loader[key].bind(null, options));
        });
        function nextLoader(content) {
            if (!loaderFunctions.length) {
                resolve(content);
                return;
            }
            const result = loaderFunctions.pop()(content);
            nextLoader(result);
        }
        nextLoader(content);
    });
}
exports.loader = loader;
;
//# sourceMappingURL=loader.js.map