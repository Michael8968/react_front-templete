"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceGenerate = void 0;
const fs = require("fs-extra");
const lang_1 = require("../util/lang");
const setTsName = (item, action) => {
    let { formatUrl } = item;
    formatUrl = formatUrl.split('?')[0];
    const strArr = formatUrl.split('/').map(item => {
        return item.replace(/{|}/g, '').toLocaleLowerCase().split('_').map(subItem => {
            return subItem.replace(/:/, '').replace(/^\S/, s => s.toUpperCase());
        });
    });
    const result = [].concat(...[...strArr].splice(2));
    return `${action.replace(/^\S/, s => s.toUpperCase())}${result.join('')}`;
};
const setActionName = (item, key) => {
    let { formatUrl } = item;
    formatUrl = formatUrl.split('?')[0];
    const strArr = formatUrl.split('/').map(item => {
        return item.replace(/{|}/g, '').toLocaleLowerCase().split(/_|-/).map(subItem => {
            return subItem.replace(/:/, '').replace(/^\S/, s => s.toUpperCase());
        });
    });
    const result = [].concat(...[...strArr].splice(1));
    return `${key}${result.join('')}`;
};
const setParams = (urlParams, params, request, response, responseType) => {
    const { fileType, fileName, interfaces = [] } = params;
    function setUrlParams() {
        if (urlParams.length > 0) {
            return `${urlParams.join(', ')}, `;
        }
        return '';
    }
    const ps = urlParams.length ? `{ ${setUrlParams()}...params }` : `params`;
    return `(${ps}={}, config={})`;
};
const setAjax = (item, key, action, params) => {
    const modify = ['post', 'put', 'patch'];
    const { description, summary, parameters = [], consumes = [], responses } = item;
    const actionName = setActionName(item, key);
    const request = setTsName(item, action);
    let response = '';
    let responseType = '';
    let urlParams = [];
    let url = item.url;
    let method = key;
    parameters.map(item => {
        if (item.in === 'path') {
            urlParams.push(item.name);
            url = url.replace(`{${item.name}}`, '${' + item.name + '}');
            url = url.replace(`:${item.name}`, '${' + item.name + '}');
        }
    });
    if (modify.indexOf(key) !== -1) {
        return `
/**
 * @desc ${description || summary}
 */
export function ${actionName} ${setParams(urlParams, params, request, response, responseType)} => {
  return service.${method}(@@${url}@@, params, config);
}
    `;
    }
    return `
/**
 * @desc ${description || summary}
 */
export function ${actionName} ${setParams(urlParams, params, request, response, responseType)} => {
  return service.${method}(@@${url}@@, { ...config, params });
}
  `;
};
const setActionContent = (data, params) => {
    let result = '';
    Object.keys(data).map(el => {
        Object.keys(data[el]).map(key => {
            const item = data[el][key];
            const action = Object.keys(data[el]).length > 1 ? key : '';
            result += setAjax(item, key.toLowerCase(), action, params).replace(/@@/g, '`');
        });
    });
    return result;
};
const setServicesHeader = (params) => {
    const { fileType, servicesHeader } = params;
    return servicesHeader;
};
const setServiceContent = (data, params) => {
    return `
/**
 * ax-snippets 生成的 Service
 */    
${setServicesHeader(params)}   
${setActionContent(data, params)}
  `;
};
function serviceGenerate(data, params) {
    const { outDir, fileType = 'ts', fileName } = params;
    const value = setServiceContent(data, params);
    return new Promise((resolve, reject) => {
        fs.outputFile(`${outDir}/${fileName}.${fileType}`, lang_1.format(value), err => {
            if (err) {
                reject(err);
            }
            console.log(`Generate ${fileName}.ts success!`);
            resolve();
        });
    });
}
exports.serviceGenerate = serviceGenerate;
//# sourceMappingURL=service-generate.js.map