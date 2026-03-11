import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Space, Card, message, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

const NhanVienPage = () => {
  const { employees, save, remove } = useModel('nhanvien');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const showModalAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };


  const showModalEdit = (record: any) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      save({ ...values, id: editingId }); 
      
      message.success(editingId ? 'Cập nhật nhân viên thành công!' : 'Thêm nhân viên mới thành công!');
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.log('Validate lỗi:', error);
    }
  };

  const columns = [
    {
      title: 'Tên nhân viên',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giới hạn khách/ngày',
      dataIndex: 'maxCustomers',
      key: 'maxCustomers',
      align: 'center' as const,
    },
    {
      title: 'Lịch làm việc',
      dataIndex: 'schedule',
      key: 'schedule',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          {/* Nút Sửa */}
          <Button 
            icon={<EditOutlined />} 
            type="link" 
            onClick={() => showModalEdit(record)}
          >
            Sửa
          </Button>

          {/* Nút Xóa */}
          <Popconfirm
            title="Xác nhận xóa nhân viên này?"
            onConfirm={() => {
              remove(record.id);
              message.success('Đã xóa nhân viên');
            }}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button icon={<DeleteOutlined />} danger type="link">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card 
      title={<span><UserOutlined /> Quản lý nhân viên</span>} 
      extra={
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={showModalAdd}
        >
          Thêm mới
        </Button>
      }
    >
      <Table 
        dataSource={employees} 
        columns={columns} 
        rowKey="id" 
        pagination={{ pageSize: 5 }}
        bordered
      />

      <Modal
        title={editingId ? "Cập nhật thông tin nhân viên" : "Thêm nhân viên mới"}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Họ tên nhân viên"
            rules={[{ required: true, message: 'Vui lòng nhập tên nhân viên!' }]}
          >
            <Input placeholder="Ví dụ: Nguyễn Văn A" />
          </Form.Item>

          <Form.Item
            name="maxCustomers"
            label="Số khách tối đa/ngày"
            initialValue={10}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="schedule"
            label="Lịch làm việc"
          >
            <Input placeholder="Ví dụ: Thứ 2 - Thứ 6 (08:00 - 17:00)" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default NhanVienPage;