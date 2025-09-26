import React from 'react';
import { PlusOutlined, CloseCircleFilled, DownloadOutlined } from '@ant-design/icons';
import { Image } from 'antd';
import styles from './index.less';
import { downloadFileByUrl } from '@/util';

interface IProps {
  fileList: any[];
  onRemove: (fileList: any[]) => void;
  disabled: boolean;
}
export const getFileType = (fileName: string) => {
  const extension = fileName?.split('.').pop()?.toLowerCase();
  const typeMap: { [key: string]: string } = {
    pdf: 'PDF',
    doc: 'Word',
    docx: 'Word',
    xls: 'Excel',
    xlsx: 'Excel',
    ppt: 'PPT',
    pptx: 'PPT',
    txt: '文本',
    csv: 'CSV',
    zip: '压缩包',
    rar: '压缩包',
    '7z': '压缩包',
    mp4: '视频',
    avi: '视频',
    mov: '视频',
    mp3: '音频',
    wav: '音频',
    jpg: '图片',
    jpeg: '图片',
    png: '图片',
    gif: '图片',
    svg: '图片',
  };
  return typeMap[extension || ''] || '文件';
};
const Grid: React.FC<IProps> = ({ fileList, onRemove, disabled }) => {
  // 渲染网格项
  const renderGridItems = () => {
    return fileList.map((file, index) => {
      const fileType = getFileType(file.response?.name);
      return (
        <div key={index} className={styles.gridItem}>
          {fileType === '图片' ? (
            <Image src={file.response?.fileUrl} alt={`Grid item ${index + 1}`} />
          ) : (
            <div className={styles['grid-number']}>{file.response?.name}</div>
          )}
          {!disabled && (
            <CloseCircleFilled
              onClick={() => {
                onRemove(fileList.filter(file2 => file2.id !== file.id));
              }}
              className={styles['close-icon']}
            />
          )}
          {fileType !== '图片' && (
            <div className={styles['grid-item-mask']}>
              <DownloadOutlined
                onClick={() => {
                  downloadFileByUrl(file.response?.fileUrl, file.response?.name);
                }}
                style={{ fontSize: 20, color: '#fff' }}
              />
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div style={{ width: '100%' }}>
      <div className={styles.grid}>{renderGridItems()}</div>
    </div>
  );
};

export default Grid;
