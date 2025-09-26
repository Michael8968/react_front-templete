"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tsGenerate = void 0;
const fs = require("fs-extra");
const lang_1 = require("../util/lang");
const type = {
    'integer': 'number',
    'long': 'number',
    'float': 'number',
    'double': 'number',
    'string': 'string',
    'byte': 'string',
    'binary': 'string',
    'date': 'string',
    'dateTime': 'string',
    'password': 'string',
    'boolean': 'boolean',
    'array': '[]',
};
const interfaces = [];
const setName = (item, action) => {
    let { formatUrl } = item;
    formatUrl = formatUrl.split('?')[0];
    const strArr = formatUrl.split('/').map(item => {
        return item.replace(/{|}/g, '').toLocaleLowerCase().split(/_|-/).map(subItem => {
            return subItem.replace(/:/, '').replace(/^\S/, s => s.toUpperCase());
        });
    });
    const result = [].concat(...[...strArr].splice(2));
    return `${action.replace(/^\S/, s => s.toUpperCase())}${result.join('')}`;
};
const setParameters = (parameters = [], swagger) => {
    return parameters.map((item) => {
        if (item.schema) {
            const { properties = [] } = swagger.definitions[lang_1.replace(item.schema.$ref)];
            return setProperties(properties);
        }
        if (item.type === 'array') {
            if (item.items && item.items.$ref) {
                const ts = lang_1.replaceToUpperCase(item.items.$ref);
                return `${item.name}${item.required ? '' : '?'}: ${ts}${type[item.type] || 'any'}`;
            }
            if (item.items) {
                return `${item.name}${item.required ? '' : '?'}: ${type[item.items.type]}${type[item.type] || 'any'}`;
            }
            return `${item.name}${item.required ? '' : '?'}: any${type[item.type] || 'any'}`;
        }
        return `${item.name}${item.required ? '' : '?'}: ${type[item.type] || 'any'}`;
    });
};
const setPaths = (item, swagger, action) => {
    const name = setName(item, action);
    if (!item.parameters) {
        return '';
    }
    const parameters = item.parameters.filter((item) => item.in !== 'header');
    if (parameters.length === 0) {
        return '';
    }
    interfaces.push(name);
    return `export interface ${name} {
    ${setParameters(parameters, swagger)}
  }`;
};
const setProperties = (properties) => {
    return Object.keys(properties).map(key => {
        const item = properties[key];
        switch (item.type) {
            case 'object':
                if (!item.$ref) {
                    return `${key}: object`;
                }
                const ts = lang_1.replaceToUpperCase(item.$ref);
                return `${key}: ${ts}`;
            case 'array':
                if (item.items.$ref) {
                    const ts = lang_1.replaceToUpperCase(item.items.$ref);
                    return `${key}: ${ts}${type[item.type] || 'any'}`;
                }
                return `${key}: ${type[item.items.type]}${type[item.type] || 'any'}`;
            default:
                return `${key}: ${type[item.type] || 'any'}`;
        }
    });
};
const setDefintions = (item, key) => {
    const name = key.replace(/^\S/, s => s.toUpperCase());
    if (item.type === 'array') {
        interfaces.push(name);
        return `export type ${name} = ${lang_1.replace(item.items.$ref).split('.')[1]}${type[item.type]};`;
    }
    if (!item.properties) {
        return '';
    }
    interfaces.push(name);
    return `export interface ${name} {
    ${setProperties(item.properties)}
  }`;
};
const setInterfaceContent = (swagger) => {
    const { paths, definitions } = swagger;
    let result = '';
    Object.keys(definitions).map(key => {
        const item = definitions[key];
        result += setDefintions(item, key);
    });
    Object.keys(paths).map(el => {
        Object.keys(paths[el]).map(key => {
            const item = paths[el][key];
            const action = Object.keys(paths[el]).length > 1 ? key : '';
            result += setPaths(item, swagger, action);
        });
    });
    return result;
};
const setTsContent = (swagger, namespace) => {
    const result = `
    /* eslint-disable @typescript-eslint/no-empty-interface */
    /**
     * ax-snippets 生成的 ts
     */
    declare namespace ${namespace} {
      ${setInterfaceContent(swagger)}
    };
  `;
    return {
        result,
    };
};
function tsGenerate(swagger, origin, outDir) {
    const { name } = origin;
    const { result } = setTsContent(swagger, name);
    return new Promise((resolve, reject) => {
        fs.outputFile(`${outDir}/typing/${name}.d.ts`, lang_1.format(result), err => {
            if (err) {
                reject(err);
            }
            console.log(`Generate ${name}.d.ts success!`);
            resolve(interfaces);
        });
    });
}
exports.tsGenerate = tsGenerate;
;
//# sourceMappingURL=ts-generate.js.map