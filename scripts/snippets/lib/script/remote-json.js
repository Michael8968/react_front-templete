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
exports.remoteJson = void 0;
const node_fetch_1 = require("node-fetch");
function remoteJson(originUrl, options = {}) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield node_fetch_1.default(originUrl, options);
            if (response.status === 200) {
                const swagger = yield response.text();
                return JSON.parse(swagger);
            }
        }
        catch (e) {
            throw new Error(e.message);
        }
    });
}
exports.remoteJson = remoteJson;
;
//# sourceMappingURL=remote-json.js.map