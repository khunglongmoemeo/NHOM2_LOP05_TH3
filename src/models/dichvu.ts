import { useState, useCallback, useEffect } from 'react';
import { getServices, saveService, deleteService } from '@/services/DichVu';

export default () => {
  const [services, setServices] = useState<any[]>([]);

  const reload = useCallback(() => {
    const data = getServices();
    setServices(data || []);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const save = (values: any) => {
    saveService(values);
    reload();
  };

  const remove = (id: string) => {
    deleteService(id);
    reload();
  };

  return { 
    services, 
    save,
    remove,
    reload 
  };
};