declare namespace NhanVien {
  type Record = {
    id: string;
    name: string;
    maxCustomers: number;
    schedule: string;
  };

  type ListResult = {
    data: Record[];
    total: number;
    success: boolean;
  };
}