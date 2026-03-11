import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Space, Card, message, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

const DichVuPage = () => {
  const { services, save, remove } = useModel('dichvu');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm(); // Khai báo bộ điều khiển form

  // Mở modal thêm mới
  const showModalAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  // Mở modal sửa
  const showModalEdit = (record: any) => {
    setEditingId(record.id);
    form.setFieldsValue(record); // Đổ dữ liệu vào form
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      save({ ...values, id: editingId }); 
      message.success(editingId ? 'Cập nhật thành công!' : 'Thêm mới thành công!');
      setIsModalVisible(false);
    } catch (error) {
      console.log('Lỗi:', error);
    }
  };

  const columns = [
    { title: 'Tên dịch vụ', dataIndex: 'name', key: 'name' },
    { 
      title: 'Giá (VNĐ)', 
      dataIndex: 'price', 
      render: (val: number) => val?.toLocaleString('vi-VN') 
    },
    { 
      title: 'Thời gian', 
      dataIndex: 'duration', 
      render: (val: number) => val ? `${val} phút` : '-' 
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} type="link" onClick={() => showModalEdit(record)}>
            Sửa
          </Button>
          <Popconfirm title="Xác nhận xóa?" onConfirm={() => remove(record.id)}>
            <Button icon={<DeleteOutlined />} danger type="link">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card 
      title="Quản lý dịch vụ" 
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={showModalAdd}>Thêm mới</Button>}
    >
      <Table dataSource={services} columns={columns} rowKey="id" bordered />
      <Modal
        title={editingId ? "Sửa dịch vụ" : "Thêm dịch vụ mới"}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên dịch vụ" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá">
            <InputNumber style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
          </Form.Item>
          <Form.Item name="duration" label="Thời gian (phút)">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default DichVuPage;