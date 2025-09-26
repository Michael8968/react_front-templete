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
exports.generateHock = exports.updateHock = exports.syncHock = exports.diff = exports.initConfig = void 0;
const path = require("path");
const fs = require("fs-extra");
const loader_1 = require("./loader");
const script_1 = require("./script");
const diff_1 = require("./util/diff");
const generator_1 = require("./generator");
const DEFAULT_FILE_NAME = 'api';
let config = {
    rootPath: '',
    outDir: '',
    typingDir: '',
    fileType: 'ts',
    origins: [],
    rules: [{
            test: 'format',
            use: ['format-loader'],
        }],
    servicesHeader: '',
};
let swagger = [];
exports.initConfig = (filePath, rootPath) => {
    config = Object.assign(config, fs.readJsonSync(filePath));
    config.rootPath = rootPath;
    config.outDir = path.join(rootPath, config.outDir);
    config.origins.forEach((item, index) => {
        if (!item.name) {
            item.name = `${DEFAULT_FILE_NAME}${index === 0 ? '' : index}`;
        }
    });
};
exports.diff = () => {
    const { outDir, origins } = config;
    const diffs = [];
    origins.forEach((item, index) => {
        const lockPath = path.join(outDir, `${item.name}-lock.json`);
        const existsFile = fs.existsSync(lockPath);
        if (existsFile) {
            const newJson = swagger[index].paths;
            const oldJson = fs.readJSONSync(lockPath);
            const list = diff_1.deepDifInterface(oldJson, newJson);
            diffs.push({
                origins: `数据源${item.name}有${list.length}更新`,
                list,
            });
        }
    });
    return diffs;
};
exports.syncHock = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('syncHock start');
    const { origins, rootPath, rules } = config;
    const promises = [];
    let loaders = getLoader(rules, 'format');
    origins.forEach((item) => {
        if (item.rules) {
            loaders = getLoader(item.rules, 'format');
        }
        promises.push(script_1.readJson(item.originUrl, rootPath, item.options));
    });
    yield Promise.all(promises).then(function (results) {
        results.map((item) => __awaiter(this, void 0, void 0, function* () { return item.paths = yield loader_1.loader(loaders, item.paths); }));
        swagger = results;
    }).catch(function (e) {
        return e;
    });
    console.log('syncHock end');
});
exports.updateHock = (pickItem) => __awaiter(void 0, void 0, void 0, function* () {
    const { outDir, origins } = config;
    origins.forEach((item, index) => {
        const lockPath = path.join(outDir, `${item.name}-lock.json`);
        const existsFile = fs.existsSync(lockPath);
        if (existsFile) {
        }
    });
});
exports.generateHock = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('generateHock start');
    yield exports.syncHock();
    const tsPromises = [];
    const servicePromises = [];
    const lockPromises = [];
    swagger.forEach((item, index) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            fileName: config.origins[index].name,
            outDir: config.outDir,
            fileType: config.fileType,
            servicesHeader: config.servicesHeader,
        };
        tsPromises.push(generator_1.tsGenerate(item, config.origins[index], config.typingDir));
        lockPromises.push(generator_1.lockGenerate(item.paths, params));
    }));
    const interfaces = yield Promise.all(tsPromises).catch(function (e) {
        return e;
    });
    yield Promise.all(lockPromises).catch(function (e) {
        return e;
    });
    swagger.forEach((item, index) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            fileName: config.origins[index].name,
            outDir: config.outDir,
            fileType: config.fileType,
            servicesHeader: config.servicesHeader,
            interfaces: interfaces[index] || [],
        };
        servicePromises.push(generator_1.serviceGenerate(item.paths, params));
    }));
    yield Promise.all(servicePromises).catch(function (e) {
        return e;
    });
    console.log('generateHock end');
});
const getLoader = (rules, test) => {
    let loaders = [];
    rules.forEach(item => {
        if (test === item.test) {
            loaders = item.use;
        }
    });
    return loaders;
};
//# sourceMappingURL=manager.js.map