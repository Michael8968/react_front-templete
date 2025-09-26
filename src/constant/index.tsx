export const PAGINATIONCONFIG = {
  defaultPageSize: 10, // 每页显示的记录数，默认为 10
  pageSizeOptions: ['10', '20', '50', '100'], // 可选择的每页显示记录数选项
  showSizeChanger: true, // 是否显示“每页显示条数”选择器
  showQuickJumper: true, // 是否显示快速跳转至某页的输入框
  showTotal: (total: number): string => `共 ${total} 条数据`, // 自定义显示总记录数的方式
};

export const MENU = [
  {
    name: '增删改查Demo',
    key: 'home',
    url: '/home',
  },
  {
    name: '上传/下载Demo',
    key: 'upDown',
    url: '/upDown',
  },
];

export const PLACEHOLDER = '---';
