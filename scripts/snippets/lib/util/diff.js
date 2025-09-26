"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepDifInterface = void 0;
const diff_json_1 = require("diff-json");
function deepDifInterface(current, next) {
    const diffs = [];
    const diffResult = diff_json_1.diff(current, next);
    const map = {
        remove: '接口已删除',
        add: '新增接口',
        update: '接口有更新'
    };
    diffResult.map((item) => {
        const { key, type } = item;
        diffs.push({
            label: key,
            type,
            description: `${map[type]}`
        });
    });
    return diffs;
}
exports.deepDifInterface = deepDifInterface;
;
//# sourceMappingURL=diff.js.map