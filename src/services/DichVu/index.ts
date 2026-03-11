const KEY = 'ptit_services';

export const getServices = (): any[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveService = (values: any) => {
  const list = getServices();
  const newList = values.id 
    ? list.map(item => item.id === values.id ? values : item)
    : [...list, { ...values, id: `svc_${Date.now()}` }];
  localStorage.setItem(KEY, JSON.stringify(newList));
  return true;
};

export const deleteService = (id: string) => {
  const list = getServices();
  const newList = list.filter(item => item.id !== id);
  localStorage.setItem(KEY, JSON.stringify(newList));
  return true;
};