// 规则：https://github.com/evcohen/eslint-plugin-jsx-a11y
module.exports = {
  rules: {
    // 组件会生成一个有效的href属性。
    'jsx-a11y/anchor-is-valid': 0,

    // 强制执行<audio>和<video>元素必须有<track>作为标题。
    'jsx-a11y/media-has-caption': 0,

    // 强制可单击的非交互式元素至少具有一个键盘事件侦听器。
    'jsx-a11y/click-events-have-key-events': 0,

    // 强制可移动的非交互式元素至少具有一个键盘事件侦听器。
    'jsx-a11y/mouse-events-have-key-events': 0,

    // 不应该为非交互式元素分配鼠标或键盘事件侦听器。
    'jsx-a11y/no-noninteractive-element-interactions': 0,

    // 强制具有单击处理程序的非交互式、可见元素(如<div>)使用role属性。
    'jsx-a11y/no-static-element-interactions': 0,

    // 强制标签标签具有文本标签和关联控件。
    'jsx-a11y/label-has-associated-control': 0,

    // 标签具有for属性
    'jsx-a11y/label-has-for': 0,
  },
};
