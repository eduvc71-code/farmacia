import React, { useEffect, useMemo, useState } from 'react';
import Button from '../components/common/Button';
import DataTable from '../components/common/DataTable';
import FormInput from '../components/common/FormInput';
import MainLayout from '../components/layout/MainLayout';
import Modal from '../components/common/Modal';
import { createProducto, deleteProducto, listProductos } from '../services/productoService';

const initialForm = {
  nombre: '',
  codigo_interno: '',
  codigo_barras: '',
  laboratorio: '',
  presentacion: '',
  ubicacion: '',
  precio_compra: '',
  precio_venta: '',
  stock_actual: '',
  stock_minimo: '10',
  fecha_vencimiento: '',
};

const Productos = ({ user, activePage, onNavigate, onLogout }) => {
  const [productos, setProductos] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  const loadProductos = async (search = query) => {
    setLoading(true);
    setError('');

    try {
      const response = await listProductos({ q: search, soloActivos: true });
      setProductos(response.data || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProductos('');
  }, []);

  const columns = useMemo(
    () => [
      { key: 'codigo_interno', label: 'Codigo' },
      { key: 'nombre', label: 'Producto' },
      { key: 'laboratorio', label: 'Laboratorio' },
      { key: 'stock_actual', label: 'Stock' },
      {
        key: 'precio_venta',
        label: 'Precio',
        render: (row) => `Bs ${Number(row.precio_venta || 0).toFixed(2)}`,
      },
      {
        key: 'actions',
        label: '',
        render: (row) => (
          <button className="link-button danger" onClick={() => handleDelete(row.id)}>
            Desactivar
          </button>
        ),
      },
    ],
    []
  );

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSearch = (event) => {
    event.preventDefault();
    loadProductos(query);
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      await createProducto(form);
      setForm(initialForm);
      setModalOpen(false);
      await loadProductos();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');

    try {
      await deleteProducto(id);
      await loadProductos();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <MainLayout user={user} activePage={activePage} onNavigate={onNavigate} onLogout={onLogout}>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Inventario</p>
          <h1>Productos</h1>
        </div>
        <Button onClick={() => setModalOpen(true)}>Nuevo producto</Button>
      </div>

      <form className="toolbar" onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por nombre o codigo"
        />
        <Button type="submit">Buscar</Button>
      </form>

      {error && <div className="alert error">{error}</div>}

      <section className="table-shell">
        {loading ? <p className="muted">Cargando productos...</p> : <DataTable columns={columns} rows={productos} />}
      </section>

      <Modal open={modalOpen} title="Nuevo producto" onClose={() => setModalOpen(false)}>
        <form className="product-form" onSubmit={handleCreate}>
          <FormInput label="Nombre" value={form.nombre} onChange={(event) => updateField('nombre', event.target.value)} required />
          <FormInput label="Codigo interno" value={form.codigo_interno} onChange={(event) => updateField('codigo_interno', event.target.value)} />
          <FormInput label="Codigo de barras" value={form.codigo_barras} onChange={(event) => updateField('codigo_barras', event.target.value)} />
          <FormInput label="Laboratorio" value={form.laboratorio} onChange={(event) => updateField('laboratorio', event.target.value)} />
          <FormInput label="Presentacion" value={form.presentacion} onChange={(event) => updateField('presentacion', event.target.value)} />
          <FormInput label="Ubicacion" value={form.ubicacion} onChange={(event) => updateField('ubicacion', event.target.value)} />
          <FormInput label="Precio compra" type="number" step="0.01" value={form.precio_compra} onChange={(event) => updateField('precio_compra', event.target.value)} />
          <FormInput label="Precio venta" type="number" step="0.01" value={form.precio_venta} onChange={(event) => updateField('precio_venta', event.target.value)} />
          <FormInput label="Stock actual" type="number" value={form.stock_actual} onChange={(event) => updateField('stock_actual', event.target.value)} />
          <FormInput label="Stock minimo" type="number" value={form.stock_minimo} onChange={(event) => updateField('stock_minimo', event.target.value)} />
          <FormInput label="Vencimiento" type="date" value={form.fecha_vencimiento} onChange={(event) => updateField('fecha_vencimiento', event.target.value)} />

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar'}
            </Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
};

export default Productos;
