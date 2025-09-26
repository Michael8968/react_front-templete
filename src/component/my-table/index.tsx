import React, { useRef } from 'react';
import { Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { TableRowSelection } from 'antd/es/table/interface';

interface TableProps<T> {
  loading: boolean;
  dataSource: T[];
  pageNumber: number;
  pageSize: number;
  total: number;
  columns: ColumnsType<T>;
  onPageChange: (pageNumber: number, pageSize: number) => void;
  rowSelection?: TableRowSelection<T>;
  rowKey?: string;
}

const MyTable = <T extends { id: number | string }>({
  loading,
  dataSource,
  pageNumber,
  pageSize,
  total,
  columns,
  onPageChange,
  rowSelection,
  rowKey,
}: TableProps<T>): JSX.Element => {
  const processedColumns: ColumnsType<T> = columns.map(column => ({
    ...column,
    ellipsis: {
      showTitle: false,
    },
    render: (text, record, index) => {
      // 如果列有自定义render，则使用自定义的render
      if (column.render) {
        return column.render(text, record, index);
      }

      // 只对字符串类型的内容进行处理
      if (typeof text !== 'string') {
        return text;
      }

      return <EllipsisTooltip title={text}>{text}</EllipsisTooltip>;
    },
  }));

  return (
    <Table<T>
      columns={processedColumns}
      dataSource={dataSource}
      rowKey={rowKey}
      loading={loading}
      scroll={{ x: 'max-content' }} // 添加横向滚动
      pagination={{
        total,
        current: pageNumber,
        pageSize,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: total => `共 ${total} 条记录 第 ${pageNumber} / ${Math.ceil(total / pageSize)} 页`,
        onChange: onPageChange,
      }}
      style={{
        // 添加表格样式
        width: '100%',
        overflowX: 'auto',
      }}
      rowSelection={rowSelection}
    />
  );
};

// 新增一个判断文字是否溢出的组件
const EllipsisTooltip: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [isEllipsis, setIsEllipsis] = React.useState(false);

  React.useEffect(() => {
    const span = spanRef.current;
    if (span) {
      setIsEllipsis(span.scrollWidth > span.clientWidth);
    }
  }, [title]);

  return (
    <span
      ref={spanRef}
      style={{
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
    >
      {isEllipsis ? (
        <Tooltip placement="topLeft" title={title}>
          {children}
        </Tooltip>
      ) : (
        children
      )}
    </span>
  );
};

// 添加全局样式
const tableStyles = `
  .ant-table {
    padding: 0 !important;
  }
  .ant-table-thead > tr > th {
    white-space: nowrap;
    max-width: 300px;
  }
  
  .ant-table-tbody > tr > td {
    max-width: 300px;
  }
`;

// 插入样式到head
const styleElement = document.createElement('style');
styleElement.innerHTML = tableStyles;
document.head.appendChild(styleElement);

MyTable.defaultProps = {
  rowSelection: undefined,
  rowKey: 'id',
};

export default MyTable;
