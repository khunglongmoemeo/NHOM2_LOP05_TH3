import { useState } from "react";

export default () => {

  const [danhSachLichHen,setDanhSachLichHen] = useState<any[]>([]);

  const themLichHen = (lich:any)=>{

    const trung = danhSachLichHen.find(
      (l)=>
        l.nhanVienId == lich.nhanVienId &&
        l.ngay === lich.ngay &&
        l.gio === lich.gio
    );

    if(trung){
      alert("Nhân viên đã có lịch giờ này");
      return;
    }

    setDanhSachLichHen([...danhSachLichHen,lich]);

  };

  const capNhatTrangThai = (id:number,trangThai:string)=>{

    setDanhSachLichHen(
      danhSachLichHen.map((l)=>
        l.id === id ? {...l,trangThai} : l
      )
    );

  };

  const xoaLichHen = (id:number)=>{

    setDanhSachLichHen(
      danhSachLichHen.filter((l)=> l.id !== id)
    );

  };

  return {
    danhSachLichHen,
    themLichHen,
    capNhatTrangThai,
    xoaLichHen
  };

};