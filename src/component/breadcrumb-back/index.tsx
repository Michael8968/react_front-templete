/* eslint-disable @typescript-eslint/no-empty-function */
import React, { useState } from 'react';
import { Button, Input } from 'antd';
import { ArrowLeftOutlined, EditOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import styles from './index.module.css';

interface BreadcrumbBackProps {
  title: string;
  backPath: string;
  className?: string;
  onBackBtnClicked?: () => void;
  onTitleEdit?: (newTitle: string) => void;
  editable?: boolean;
  right?: React.ReactNode;
}

const BreadcrumbBack: React.FC<BreadcrumbBackProps> = ({
  title,
  backPath,
  className,
  onBackBtnClicked,
  onTitleEdit,
  editable = false,
  right,
}) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(title);

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(title);
  };

  const handleSave = () => {
    if (onTitleEdit && editValue.trim() !== title) {
      onTitleEdit(editValue.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(title);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`${styles.headerBar} ${className || ''}`}>
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        className={styles.backBtn}
        onClick={() => {
          if (onBackBtnClicked) {
            onBackBtnClicked();
          } else {
            navigate(backPath);
          }
        }}
      >
        返回
      </Button>
      <div className={styles.titleInfo}>
        {isEditing ? (
          <div className={styles.editContainer}>
            <Input
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className={styles.editInput}
              autoFocus
              maxLength={100}
            />
            <div className={styles.editActions}>
              <Button type="text" icon={<CheckOutlined />} onClick={handleSave} className={styles.editBtn} />
              <Button type="text" icon={<CloseOutlined />} onClick={handleCancel} className={styles.editBtn} />
            </div>
          </div>
        ) : (
          <div title={title}>{title}</div>
        )}
      </div>
      {editable && !isEditing && (
        <Button type="text" icon={<EditOutlined />} onClick={handleEdit} className={styles.editIcon} />
      )}
      {right && <div className={styles.right}>{right}</div>}
    </div>
  );
};

BreadcrumbBack.defaultProps = {
  className: '',
  onBackBtnClicked: null,
  onTitleEdit: null,
  editable: false,
  right: null,
};

export default BreadcrumbBack;
