import React from 'react';
import { Form, Space, Button } from 'antd';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

const StyledForm = styled(Form)`
  .ant-form-item {
    margin-bottom: 10px;
  }
`;

const StyledSpace = styled(Space)`
  align-items: flex-end;
  margin-bottom: 10px;
`;

interface SearchFormProps {
  children: React.ReactNode;
  onSearch: (values: any) => void;
  onReset: () => void;
  formInstance?: any;
}

const SearchForm: React.FC<SearchFormProps> = ({ children, onSearch, onReset, formInstance }) => {
  const [form] = Form.useForm();
  const formRef = formInstance || form;

  const handleSearch = () => {
    formRef.validateFields().then(values => {
      onSearch(values);
    });
  };

  const handleReset = () => {
    formRef.resetFields();
    onReset();
  };

  return (
    <Container>
      <StyledForm layout="inline" form={formRef}>
        {children}
      </StyledForm>
      <StyledSpace>
        <Button type="primary" onClick={handleSearch}>
          查询
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </StyledSpace>
    </Container>
  );
};

SearchForm.defaultProps = {
  formInstance: null,
};

export default SearchForm;
