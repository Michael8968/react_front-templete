# eslint

[![Pipeline Status](https://code.byted.org/aixue-fe-package/ea-eslint-config-ea/badges/master/pipeline.svg)](https://code.byted.org/aixue-fe-package/ea-eslint-config-ea/commits/master)
[![NPM Version](http://web-bnpm.byted.org/badge/v/@ea/eslint-config-ea.svg)](http://web-bnpm.byted.org/package/@ea/eslint-config-ea)
[![NPM Downloads](http://web-bnpm.byted.org/badge/d/@ea/eslint-config-ea.svg)](http://web-bnpm.byted.org/package/@ea/eslint-config-ea)

eslint 规范

-   基于 `eslint-config-airbnb` 定制的适合自己的代码规范配置
-   基于 `eslint-plugin-react-hooks`
-   基于 `prettier` 定制代码风格，
-   基于 `@typescript-eslint` 定制 typescript 规范

版本要求
- eslint ^6.0.0
- prettier@^1.18.0

## 规则列表

| 名称                      | 包含规则                                              | 解析器                        |
| ------------------------- | ----------------------------------------------------- | ----------------------------- |
| [标准规则](#标准规则)     | [eslint-config-airbnb][]                              | [babel-eslint][] eslint-plugin-react-hooks             |
| [TypeScript](#typescript) | [eslint-config-airbnb-base][]、[@typescript-eslint][] | [@typescript-eslint/parser][] eslint-plugin-react-hooks |

[babel-eslint]: https://github.com/babel/babel-eslint
[eslint-config-airbnb]: https://www.npmjs.com/package/eslint-config-airbnb
[eslint-config-airbnb-base]: https://www.npmjs.com/package/eslint-config-airbnb-base
[@typescript-eslint/parser]: https://github.com/typescript-eslint/typescript-eslint/tree/master/packages/parser
[@typescript-eslint]: https://github.com/typescript-eslint/typescript-eslint/tree/master/packages/eslint-plugin#supported-rules

### 安装

```bash
npm install --save-dev @ea/eslint-config-ea@^2.0.0 eslint@^6.0.0 prettier@^1.18.0 && npm install
```

### 使用

#### 标准规则

在你的项目根目录下创建 `.eslintrc`，并将以下内容复制到文件中：

```json
{
    "extends": ["./scripts/eslint"]
}
```

#### TypeScript

在你的项目根目录下创建 `.eslintrc`，并将以下内容复制到文件中：

```json
{
    "extends": ["./scripts/eslint/typescript"]
}
```

### 在 VSCode 中使用

在 VSCode 中，默认 ESLint 并不能识别 `.ts` 或 `.tsx` 文件，需要在「文件 => 首选项 => 设置」里做如下配置：

```json
{
    "eslint.validate": ["javascript", "javascriptreact", "typescript", "typescriptreact"]
}
```

### VSCode 中的 autoFixOnSave 没有效果

如果需要针对 `.ts` 和 `.tsx` 文件开启 ESLint 的 autoFix，则需要配置成：

```json
{
    "eslint.autoFixOnSave": true,
    "eslint.validate": [
        "javascript",
        "javascriptreact",
        {
            "language": "typescript",
            "autoFix": true
        },
        {
            "language": "typescriptreact",
            "autoFix": true
        }
    ]
}
```

### VScode Prettier 支持 eslint 格式化代码
配置此项后，项目根目录不需要配置 .prettierrc 文件，编辑器 Prettier 格式化，会基于 eslint 里的 prettier 格式
```json
    "prettier.eslintIntegration": true
```

### prettier 配置
eslint 已内置 prettier 团队规范

```json
{
    "arrowParens": "avoid",
    "trailingComma": "es5",
    "tabWidth": 4,
    "semi": true,
    "singleQuote": true,
    "printWidth": 120
}
```
也可以在项目根目录创建 .prettierrc.js 引入配置
```javascript
const prettier = require("./scripts/prettier")
module.exports = {
  ...prettier
}
```
