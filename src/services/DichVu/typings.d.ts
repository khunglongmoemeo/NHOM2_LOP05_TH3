declare namespace DichVu {
  type Record = {
    id: string;
    name: string;
    price: number;
    duration: number;
  };

  type ListResult = {
    data: Record[];
    total: number;
    success: boolean;
  };
}