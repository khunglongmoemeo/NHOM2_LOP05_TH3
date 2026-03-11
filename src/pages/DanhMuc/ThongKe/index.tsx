import { useModel } from "umi";
import { Card } from "antd";

export default function ThongKe(){

  const { danhSachLichHen } = useModel("lichHen");

  const tongLich = danhSachLichHen.length;

  const hoanThanh = danhSachLichHen.filter(
    (l:any)=>l.trangThai==="Hoàn thành"
  ).length;

  return(

    <Card title="Thống kê">

      <h3>Tổng số lịch hẹn: {tongLich}</h3>

      <h3>Số lịch hoàn thành: {hoanThanh}</h3>

    </Card>

  )

}