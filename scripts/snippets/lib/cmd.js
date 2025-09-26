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
const path = require("path");
const program = require("commander");
const fs = require("fs-extra");
const index_1 = require("./index");
const packageFilePath = path.join(__dirname, '..', 'package.json');
const packageInfo = JSON.parse(fs.readFileSync(packageFilePath, 'utf8'));
const currentVersion = packageInfo.version;
const PROJECT_ROOT = process.cwd();
const config = {
    "origins": [
        {
            "originUrl": "",
            "name": ""
        }
    ],
    "outDir": "/src/service",
    "servicesHeader": "mport BaseService from './base';"
};
program
    .version(currentVersion, '-v, --version').usage('[命令] [配置项]');
(() => __awaiter(void 0, void 0, void 0, function* () {
    function init() {
        const filePath = path.join(PROJECT_ROOT, 'snippets-config.json');
        const existsFile = fs.existsSync(filePath);
        if (!existsFile) {
            console.log(`请先添加snippets-config.json文件，可通过init命令来初始化`);
            return true;
        }
        index_1.initConfig(filePath, PROJECT_ROOT);
    }
    program
        .command('init')
        .description('初始化配置')
        .action(() => {
        const filePath = path.join(PROJECT_ROOT, 'snippets-config.json');
        const existsFile = fs.existsSync(filePath);
        if (existsFile) {
            console.log(`已存在snippets-config.json文件`);
            return;
        }
        fs.outputJson(`${PROJECT_ROOT}/snippets-config.json`, config, { spaces: 2 }, err => {
            if (err) {
                return console.error(err);
            }
            ;
            console.log(`初始化配置${PROJECT_ROOT}/snippets-config.json成功`);
        });
    });
    program
        .command('sync')
        .description('同步代码')
        .action(() => __awaiter(void 0, void 0, void 0, function* () {
        if (init()) {
            return;
        }
        ;
        yield index_1.syncHock();
        const diffs = index_1.diff();
        diffs.map(item => {
            console.log(item.origins);
            const list = item.list;
            list.map(el => {
                console.log(`${el.label} ${el.description}`);
            });
        });
    }));
    program
        .command('generate')
        .description('生成代码')
        .action(() => {
        if (init()) {
            return;
        }
        ;
        index_1.generateHock();
    });
}))();
program.parse(process.argv);
//# sourceMappingURL=cmd.js.map