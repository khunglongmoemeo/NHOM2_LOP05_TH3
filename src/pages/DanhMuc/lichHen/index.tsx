import { useModel } from "umi";
import React, { useState } from "react";
import { Card, Input, Select, DatePicker, TimePicker, Button, Table, Space, Tag } from "antd";
import moment, { Moment } from "moment";

export default function LichHen() {

  const { employees } = useModel("nhanvien");

  const {
    danhSachLichHen,
    themLichHen,
    capNhatTrangThai,
    xoaLichHen
  } = useModel("lichHen");

  const [tenKhach, setTenKhach] = useState("");
  const [nhanVienId, setNhanVienId] = useState<number | undefined>();
  const [ngay, setNgay] = useState<Moment | null>(null);
  const [gio, setGio] = useState<Moment | null>(null);

  const datLich = () => {

    if (!tenKhach || !nhanVienId || !ngay || !gio) {
      alert("Nhập đầy đủ thông tin");
      return;
    }

    const ngayStr = ngay.format("YYYY-MM-DD");
    const gioStr = gio.format("HH:mm");

    const trungLich = danhSachLichHen.some((lich: any) =>
      lich.nhanVienId === nhanVienId &&
      lich.ngay === ngayStr &&
      lich.gio === gioStr &&
      lich.trangThai !== "Hủy"
    );

    if (trungLich) {
      alert("Nhân viên đã có lịch trong thời gian này!");
      return;
    }

    const lichMoi = {
      id: Date.now(),
      tenKhach,
      nhanVienId,
      ngay: ngayStr,
      gio: gioStr,
      trangThai: "Chờ duyệt"
    };

    themLichHen(lichMoi);

    setTenKhach("");
    setNhanVienId(undefined);
    setNgay(null);
    setGio(null);
  };

  const columns = [
    {
      title: "Tên khách",
      dataIndex: "tenKhach",
      key: "tenKhach"
    },
    {
      title: "Nhân viên",
      render: (_: any, record: any) => {
        const nv = employees.find((e: any) => e.id === record.nhanVienId);
        return nv?.name || nv?.ten;
      }
    },
    {
      title: "Ngày",
      dataIndex: "ngay"
    },
    {
      title: "Giờ",
      dataIndex: "gio"
    },
    {
      title: "Trạng thái",
      render: (_: any, record: any) => {

        let color = "default";

        if (record.trangThai === "Chờ duyệt") color = "orange";
        if (record.trangThai === "Xác nhận") color = "blue";
        if (record.trangThai === "Hoàn thành") color = "green";
        if (record.trangThai === "Hủy") color = "red";

        return <Tag color={color}>{record.trangThai}</Tag>;
      }
    },
    {
      title: "Thao tác",
      render: (_: any, record: any) => (
        <Space>

          <Button onClick={() => capNhatTrangThai(record.id, "Xác nhận")}>
            Xác nhận
          </Button>

          <Button onClick={() => capNhatTrangThai(record.id, "Hoàn thành")}>
            Hoàn thành
          </Button>

          <Button danger onClick={() => capNhatTrangThai(record.id, "Hủy")}>
            Hủy
          </Button>

          <Button danger onClick={() => xoaLichHen(record.id)}>
            Xóa
          </Button>

        </Space>
      )
    }
  ];

  return (

    <Card title="Quản lý lịch hẹn">

      <Space direction="vertical" style={{ width: "100%" }}>

        <Input
          placeholder="Tên khách"
          value={tenKhach}
          onChange={(e) => setTenKhach(e.target.value)}
        />

        <Select
          placeholder="Chọn nhân viên"
          value={nhanVienId}
          onChange={(value) => setNhanVienId(value)}
          style={{ width: "100%" }}
        >
          {employees.map((nv: any) => (
            <Select.Option key={nv.id} value={nv.id}>
              {nv.name || nv.ten}
            </Select.Option>
          ))}
        </Select>

        <DatePicker
          style={{ width: "100%" }}
          value={ngay}
          onChange={(value) => setNgay(value)}
        />

        <TimePicker
          style={{ width: "100%" }}
          value={gio}
          onChange={(value) => setGio(value)}
          format="HH:mm"
        />

        <Button type="primary" onClick={datLich}>
          Đặt lịch
        </Button>

        <Table
          dataSource={danhSachLichHen}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />

      </Space>

    </Card>

  );
}