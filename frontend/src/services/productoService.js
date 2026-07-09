import api from './api';

const listProductos = async (params = {}) => {
  const { data } = await api.get('/productos', { params });
  return data;
};

const createProducto = async (producto) => {
  const { data } = await api.post('/productos', producto);
  return data;
};

const deleteProducto = async (id) => {
  const { data } = await api.delete(`/productos/${id}`);
  return data;
};

export { listProductos, createProducto, deleteProducto };
