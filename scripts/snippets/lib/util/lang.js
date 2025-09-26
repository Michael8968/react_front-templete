"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.format = exports.replace = exports.replaceToUpperCase = exports.isUrl = exports.isArray = exports.isObject = exports.isString = exports.isFunction = void 0;
const prettier = require("prettier");
function isType(type) {
    return function (value) {
        return {}.toString.call(value) === `[object ${type}]`;
    };
}
exports.isFunction = isType("Function");
exports.isString = isType("String");
exports.isObject = isType("Object");
exports.isArray = isType("Array");
exports.isUrl = (str) => {
    const reg = /(http|https):\/\/[\w\-_]+(\.[\w\-_]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?/;
    return reg.test(str);
};
exports.replaceToUpperCase = (str) => {
    return str.replace('#/definitions/', '').replace(/^\S/, s => s.toUpperCase());
};
exports.replace = (str) => {
    return str.replace('#/definitions/', '');
};
exports.format = (fileContent) => {
    try {
        return prettier.format(fileContent, {
            parser: 'typescript',
            trailingComma: 'es5',
            tabWidth: 2,
            semi: true,
            singleQuote: true,
            printWidth: 120,
        });
    }
    catch (e) {
        return fileContent;
    }
};
//# sourceMappingURL=lang.js.map