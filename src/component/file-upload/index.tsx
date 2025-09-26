import React, { useState } from 'react';
import { PlusOutlined, CloseCircleFilled, DownloadOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { message, Upload, Button, Tag, Row, Col, Image } from 'antd';
import type { UploadFile, UploadProps } from 'antd';
import { UploadListType } from 'antd/es/upload/interface';
import { filesApi } from '@/api/modules/files';
import { appendTokenToUrl, downloadFileByUrl, isMobile, isValidFileType } from '@/util/index';
import styles from './index.less';
import Grid, { getFileType } from './grid';

export interface UploadFileItem extends UploadFile {
  id?: string | number;
}

interface FileUploadProps {
  fileList: UploadFileItem[];
  onChange: (fileList: UploadFileItem[]) => void;
  maxCount?: number;
  accept?: string; // 文件类型
  showUploadList?: boolean;
  disabled?: boolean;
  maxSize?: number; // 最大文件大小（MB）
  buttonText?: string;
  showFileType?: boolean; // 是否显示文件类型标签
  listType?: UploadListType;
  isSingle: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({
  fileList,
  onChange,
  maxCount = 10,
  accept = '*',
  showUploadList = true,
  disabled = false,
  maxSize = 1024, // 默认100MB
  buttonText = '上传文件',
  showFileType = true,
  listType = 'text',
  isSingle = false,
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (file: File) => {
    if ((file as any).status === 'removed') {
      return false;
    }
    try {
      setUploading(true);
      const response: any = await filesApi.uploadModule(file);
      console.log('response', response);
      const newFile = {
        name: file.name,
        fileUrl: response.download_url,
        id: response.file_id,
        status: 'done',
      };
      message.success('上传成功');
      return newFile;
    } catch (error) {
      console.log('error', error);
      message.error('文件上传失败');
      return false;
    } finally {
      setUploading(false);
    }
  };

  const updateFileList = (fileList: any, file: any, uploadedFile: any) => {
    const index = fileList?.findIndex((item: any) => item.uid === file.uid);
    if (index === -1) {
      return [
        ...fileList,
        {
          ...file,
          status: 'done',
          response: uploadedFile,
          url: appendTokenToUrl(uploadedFile.fileUrl),
          id: uploadedFile.id,
        },
      ];
    }
    fileList[index] = {
      ...fileList[index],
      status: 'done',
      response: uploadedFile,
      url: appendTokenToUrl(uploadedFile.fileUrl),
      id: uploadedFile.id,
    };
    return fileList;
  };

  const handleChange: UploadProps['onChange'] = ({ file, fileList: newFileList }) => {
    // 处理文件状态变化
    // if ((file as any).status === 'removed') {
    //   onChange(newFileList);
    //   return;
    // }

    // 如果文件正在上传中，更新状态
    if (file.status === 'uploading') {
      onChange([...newFileList, ...fileList]);
      return;
    }

    // 更新文件列表状态
    onChange([...newFileList, ...fileList]);
  };

  const beforeUpload: UploadProps['beforeUpload'] = (file: File) => {
    // 检查文件大小
    const isValidType = isValidFileType(file.name, accept.split(','));
    if (!isValidType) return Upload.LIST_IGNORE;
    const isLtMaxSize = file.size / 1024 / 1024 < maxSize;
    if (!isLtMaxSize) {
      message.error(`文件大小不能超过 ${maxSize}MB!`);
      return Upload.LIST_IGNORE;
    }

    // 返回true允许上传
    return true;
  };

  const uploadButton = (
    <Button icon={<PlusOutlined />} disabled={disabled || uploading} loading={uploading}>
      {uploading ? '上传中...' : buttonText}
    </Button>
  );

  const customRequest = async (options: any) => {
    const { file, onSuccess, onError, onProgress } = options;
    try {
      // 设置上传进度
      if (onProgress) {
        onProgress({ percent: 0 });
      }

      const uploadedFile = await handleFileUpload(file);
      if (uploadedFile) {
        // 上传成功
        if (onProgress) {
          onProgress({ percent: 100 });
        }
        onChange(updateFileList(fileList, file, uploadedFile));
        onSuccess(uploadedFile, file);
      } else {
        onError(new Error('上传失败'));
      }
    } catch (error) {
      // 上传失败
      onError(error);
    }
  };

  const onRemove = (file: UploadFile) => {
    const newFileList = fileList.filter(item => item.uid !== file.uid);
    onChange(newFileList);
  };

  return (
    <>
      <Row gutter={24} style={{ width: '100%', marginBottom: 10, marginLeft: isMobile() ? 0 : -12 }}>
        {!isSingle && (
          <Grid
            fileList={fileList}
            disabled={disabled}
            onRemove={list => {
              onChange(list);
            }}
          />
        )}
        {isSingle &&
          fileList.map((file, index) => {
            const fileType = getFileType(file.response?.name);
            return (
              <Col span={24} key={file.uid}>
                <div key={index} className={styles.gridItem} style={{ width: '100%', height: 150 }}>
                  {fileType === '图片' ? (
                    <Image src={file.response?.fileUrl} alt={`Grid item ${index + 1}`} />
                  ) : (
                    <div className={styles['grid-number']}>{file.response?.name}</div>
                  )}
                  {!disabled && (
                    <CloseCircleOutlined
                      onClick={() => {
                        console.log('file', file);
                        onChange(fileList.filter(file2 => file2.id !== file.id));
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
                        style={{ fontSize: 20, color: '#fff', pointerEvents: 'auto', cursor: 'pointer' }}
                      />
                    </div>
                  )}
                </div>
              </Col>
            );
          })}
      </Row>
      <Upload
        fileList={[]}
        onChange={handleChange}
        beforeUpload={beforeUpload}
        accept={accept}
        disabled={disabled || uploading}
        maxCount={maxCount}
        customRequest={customRequest}
        onRemove={onRemove}
        listType={listType}
      >
        {fileList?.length >= maxCount ? null : uploadButton}
      </Upload>
    </>
  );
};

FileUpload.defaultProps = {
  maxCount: 10,
  accept: '.zip,.mp4,.xlsx',
  showUploadList: true,
  disabled: false,
  maxSize: 100,
  buttonText: '上传文件',
  showFileType: true,
  listType: 'text',
};

export default FileUpload;
