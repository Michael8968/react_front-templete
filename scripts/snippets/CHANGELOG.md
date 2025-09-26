## 0.1.0 / 2020-03-26
* 代码生成片段

## 0.1.2 / 2020-03-26
* 修复 responses 无返回值报错问题
* 修复 definitions type是array输出错误

## 0.1.3 / 2020-03-30
* 修复 empty-interface eslint 校验过不了 

## 0.1.6 / 2020-04-02
* 修复 /usercenter/user/get_cookie/:id 
* 修复 d.ts 重名问题, 向后兼容

## 0.1.7 / 2020-04-02
* 修复 parameters 字段为null的时候 

## 0.1.8 / 2020-04-09
* 修复 Context-type: multipart/form-data 调用 upload 方法
* 修改 params 书写

## 0.2.3 / 2020-04-13
* 修复 action name 全路径命名
* 修复 后端返回request.catalogReq 为小写字母，生成ts首字母转大写
* 修复 ServicePromise输出类型
* 修复 config interface定义
* 修复 过滤为空定义的 interface

## 0.2.5 / 2020-04-24
* 新增 请求swagger添加头信息配置

## 0.2.6 / 2020-04-27
* 修复 properties 参数问题

## 0.2.7 / 2020-05-14
* 修复 /school/api/v1/auditing-school 转成 getSchoolApiV1AuditingSchools

## 0.2.8 / 2020-06-30
* 新增 origins 选项增加 rules 字段，
* 修复 后台接口会更改接口地址，生成代码的接口方法名称会发生变化，导致引用的地方也要更新方法名称，期望通过loader插件来处理，保持方法名称不变，只替换后台接口地址。
``` javascript
"origins": [
    {
      "originUrl": "http://em-api.boe.bytedance.net/crowd/produce_api/v1/swagger/doc.json",
      "name": "cs",
      "rules": [{
        "test": "format",
        "use": [{
          "loader": "format-loader",
          "options": {
              "regexp": "\/crowd",
              "replacement": "" 
          }
        }]
      }]
    },
]
``` 