// 规则：https://github.com/benmosher/eslint-plugin-import
module.exports = {
  rules: {
    // 确保在导入路径中一致使用文件扩展名
    'import/extensions': 0,

    // 报错是因为解析路径无法识别 alias
    'import/no-unresolved': 0,

    // 此规则可以强制或不允许使用命名函数表达式
    'import/prefer-default-export': 0,

    // 禁止使用无关包
    'import/no-extraneous-dependencies': 0,
  },
};
