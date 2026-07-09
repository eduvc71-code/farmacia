import { request } from './api';

const listProductos = async (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value);
    }
  });

  const suffix = query.toString() ? `?${query.toString()}` : '';
  return request(`/productos${suffix}`);
};

const createProducto = async (producto) =>
  request('/productos', {
    method: 'POST',
    body: JSON.stringify(producto),
  });

const deleteProducto = async (id) =>
  request(`/productos/${id}`, {
    method: 'DELETE',
  });

export { listProductos, createProducto, deleteProducto };
