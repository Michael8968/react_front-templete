// 规则： https://github.com/yannickcr/eslint-plugin-react
module.exports = {
  rules: {
    // jsx 空格数
    'react/jsx-indent': [1, 4],

    //  props 空格数据
    'react/jsx-indent-props': [1, 4],

    // 防止React组件定义中缺少道具验证
    'react/prop-types': 0,

    // 强制组件方法顺序(可修复)
    'react/sort-comp': 0,

    // 防止使用危险的JSX属性
    'react/no-danger': 0,

    // 禁止在关键道具中使用数组索引
    'react/no-array-index-key': 0,

    // 防止使用不安全的target='_blank'
    'react/jsx-no-target-blank': 0,

    // 防止这种状态的直接突变
    'react/no-direct-mutation-state': 2,

    // 强制将无状态的React组件编写为纯函数
    'react/prefer-stateless-function': 0,

    // 禁止使用findDOMNode
    'react/no-find-dom-node': 0,

    // 规则强制组件中一致使用析构赋值
    'react/destructuring-assignment': 0,

    // 限制可能包含JSX的文件扩展名
    'react/jsx-filename-extension': [
      0,
      {
        extensions: ['.jsx', '.tsx'],
      },
    ],

    'no-access-state-in-setstate': 0,

    'react/jsx-props-no-spreading': 0
  },
};
