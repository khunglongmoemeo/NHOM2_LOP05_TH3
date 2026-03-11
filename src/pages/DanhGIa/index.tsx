import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Rate, message } from 'antd';
import { request } from 'umi';

const DanhGia = () => {
  const [data, setData] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const [form] = Form.useForm();
  const [replyForm] = Form.useForm();


  const loadData = async () => {
    const res = await request('/api/danhgia');
    setData(res);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newData = {
        id: Date.now(),
        ...values,
        phanHoi: '',
      };

      setData([...data, newData]);
      message.success('Thêm đánh giá thành công');

      setOpen(false);
      form.resetFields();
    });
  };

  
  const openReply = (record: any) => {
    setSelected(record);
    setReplyOpen(true);
  };

 
  const handleReply = () => {
    replyForm.validateFields().then((values) => {
      const newData = data.map((item) =>
        item.id === selected.id
          ? { ...item, phanHoi: values.phanHoi }
          : item,
      );

      setData(newData);
      message.success('Phản hồi thành công');

      setReplyOpen(false);
      replyForm.resetFields();
    });
  };

  const columns = [
    {
      title: 'Nhân viên',
      dataIndex: 'nhanVien',
    },
    {
      title: 'Đánh giá',
      dataIndex: 'sao',
      render: (sao: number) => <Rate disabled value={sao} />,
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
    },
    {
      title: 'Phản hồi',
      dataIndex: 'phanHoi',
      render: (text: string) => text || 'Chưa phản hồi',
    },
    {
      title: 'Thao tác',
      render: (_: any, record: any) => (
        <Button type="link" onClick={() => openReply(record)}>
          Phản hồi
        </Button>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Thêm đánh giá
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        style={{ marginTop: 20 }}
      />

      

      <Modal
        title="Thêm đánh giá"
        open={open}
        onOk={handleAdd}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="nhanVien"
            label="Nhân viên"
            rules={[{ required: true, message: 'Nhập tên nhân viên' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="sao"
            label="Số sao"
            rules={[{ required: true, message: 'Chọn số sao' }]}
          >
            <Rate />
          </Form.Item>

          <Form.Item name="noiDung" label="Nội dung">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>


      <Modal
        title="Phản hồi đánh giá"
        open={replyOpen}
        onOk={handleReply}
        onCancel={() => setReplyOpen(false)}
      >
        <Form form={replyForm} layout="vertical">
          <Form.Item
            name="phanHoi"
            label="Nội dung phản hồi"
            rules={[{ required: true, message: 'Nhập phản hồi' }]}
          >
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default DanhGia;