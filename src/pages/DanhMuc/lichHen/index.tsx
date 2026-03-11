import { useModel } from "umi";
import { useState } from "react";
import { Card, Input, Select, DatePicker, TimePicker, Button, Table, Space, Tag } from "antd";
import dayjs, { Dayjs } from "dayjs";

export default function LichHen() {

  const { employees } = useModel("nhanvien");

  const {
    danhSachLichHen,
    themLichHen,
    capNhatTrangThai,
    xoaLichHen
  } = useModel("lichHen");

  const [tenKhach, setTenKhach] = useState<string>("");
  const [nhanVienId, setNhanVienId] = useState<any>("");
  const [ngay, setNgay] = useState<Dayjs | null>(null);
  const [gio, setGio] = useState<Dayjs | null>(null);

  const datLich = () => {

    if (!tenKhach || !nhanVienId || !ngay || !gio) {
      alert("Nhập đầy đủ thông tin");
      return;
    }

    const ngayStr = ngay.format("YYYY-MM-DD");
    const gioStr = gio.format("HH:mm");

    // Kiểm tra trùng lịch
    const trungLich = danhSachLichHen.some((lich: any) =>
      lich.nhanVienId == nhanVienId &&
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
    setNhanVienId("");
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
      render: (record: any) => {
        const nv = employees.find((e: any) => e.id == record.nhanVienId);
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
      render: (record: any) => {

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
      render: (record: any) => (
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
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTenKhach(e.target.value)
          }
        />

        <Select
          placeholder="Chọn nhân viên"
          value={nhanVienId || undefined}
          onChange={(value: any) => setNhanVienId(value)}
        >
          {employees.map((nv: any) => (
            <Select.Option key={nv.id} value={nv.id}>
              {nv.name || nv.ten}
            </Select.Option>
          ))}
        </Select>

        <DatePicker
          style={{ width: "100%" }}
          placeholder="Chọn ngày"
          value={ngay}
          onChange={(value: Dayjs | null) => setNgay(value)}
        />

        <TimePicker
          style={{ width: "100%" }}
          placeholder="Chọn giờ"
          value={gio}
          onChange={(value: Dayjs | null) => setGio(value)}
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