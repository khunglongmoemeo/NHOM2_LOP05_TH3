import { useState, useEffect, useCallback } from 'react';
import { getEmployees, saveEmployee, deleteEmployee } from '@/services/NhanVien';

export default () => {
  const [employees, setEmployees] = useState<any[]>([]);

  const reload = useCallback(() => {
    const data = getEmployees();
    // Đảm bảo luôn là mảng để không gây lỗi render
    setEmployees(Array.isArray(data) ? data : []);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { 
    employees, 
    save: (v: any) => { saveEmployee(v); reload(); },
    remove: (id: string) => { deleteEmployee(id); reload(); }
  };
};