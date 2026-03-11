const KEY = 'ptit_employees';

export const getEmployees = (): any[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveEmployee = (values: any) => {
  const list = getEmployees();
  const newList = values.id 
    ? list.map(item => item.id === values.id ? values : item)
    : [...list, { ...values, id: `emp_${Date.now()}` }];
  localStorage.setItem(KEY, JSON.stringify(newList));
  return true;
};

export const deleteEmployee = (id: string) => {
  const list = getEmployees();
  localStorage.setItem(KEY, JSON.stringify(list.filter(item => item.id !== id)));
  return true;
};