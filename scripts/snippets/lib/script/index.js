"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readJson = void 0;
const path = require("path");
const lang_1 = require("../util/lang");
const local_json_1 = require("./local-json");
const remote_json_1 = require("./remote-json");
function readJson(originUrl, rootPath, options) {
    return __awaiter(this, void 0, void 0, function* () {
        if (lang_1.isUrl(originUrl)) {
            return yield remote_json_1.remoteJson(originUrl, options);
        }
        return yield local_json_1.localJson(path.join(rootPath, originUrl));
    });
}
exports.readJson = readJson;
;
//# sourceMappingURL=index.js.map