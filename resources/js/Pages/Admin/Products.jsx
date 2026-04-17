import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { AdminSidebar } from './Dashboard';
import Modal from '@/Components/Modal';
import Pagination from '@/Components/Pagination';
import { router } from '@inertiajs/react';
import { getProductImage } from '@/Stores/productImages';

export default function Products({ products, search: initialSearch }) {
  const [search, setSearch] = useState(initialSearch || '');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const defaultSizes = [{ ml: 60, price: '' }, { ml: 100, price: '' }];

  const [addForm, setAddForm] = useState({
    name: '', concentration: '', family: 'Fresh Aromatic',
    sizes: defaultSizes, stock: '', description: '', image_key: 'y_edt',
  });

  const [editForm, setEditForm] = useState({
    name: '', concentration: '', family: '',
    sizes: defaultSizes, stock: '', description: '',
  });

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    clearTimeout(window.__adminSearchTimer);
    window.__adminSearchTimer = setTimeout(() => {
      router.get('/admin/products', val ? { search: val } : {}, {
        preserveState: true,
        preserveScroll: true,
      });
    }, 400);
  };

  const handleAdd = () => {
    router.post('/admin/products', addForm, {
      onSuccess: () => {
        setShowAddModal(false);
        setAddForm({
          name: '', concentration: '', family: 'Fresh Aromatic',
          sizes: defaultSizes, stock: '', description: '', image_key: 'y_edt',
        });
      },
    });
  };

  const handleEdit = () => {
    router.put(`/admin/products/${editProduct.id}`, editForm, {
      onSuccess: () => setEditProduct(null),
    });
  };

  const handleToggle = (id) => {
    router.patch(`/admin/products/${id}/toggle`, {}, { preserveScroll: true });
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    router.delete(`/admin/products/${id}`, { preserveScroll: true });
  };

  const openEdit = (product) => {
    setEditProduct(product);
    setEditForm({
      name: product.name,
      concentration: product.concentration,
      family: product.family,
      sizes: typeof product.sizes === 'string' ? JSON.parse(product.sizes) : product.sizes,
      stock: product.stock,
      description: product.description || '',
    });
  };

  const families = ['Fresh Aromatic', 'Woody Aromatic', 'Floral Oriental', 'Woody Oriental'];
  const imageKeys = ['y_edt', 'y_edp', 'libre', 'myslf'];

  return (
    <MainLayout title="Admin Products">
      <div className="grid grid-cols-[220px_1fr] min-h-[calc(100vh-68px)]">
        <AdminSidebar active="products" />

        <div className="p-10 px-12 overflow-y-auto">
          <h1 className="font-display text-4xl text-text-light mb-2">Products</h1>
          <p className="text-[10px] tracking-[0.1em] text-text-muted mb-9">
            Manage your fragrance inventory
          </p>

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex gap-3 items-center">
              <input
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search products…"
                className="bg-ysl-surface border border-border-gold text-text px-3.5 py-2.5 text-[10px] tracking-[0.08em] outline-none focus:border-gold transition-colors w-[240px]"
              />
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase px-6 py-2.5 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
            >
              + Add Product
            </button>
          </div>

          {/* Table */}
          <div className="bg-ysl-surface border border-border-gold overflow-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-[8px] tracking-[0.35em] uppercase text-gold-dark px-4 py-2.5 text-left border-b border-border-gold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.data.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 text-[10px] tracking-[0.06em] text-text border-b border-border-subtle">
                      <div className="flex items-center gap-3">
                        <img src={getProductImage(p.image_key)} alt={p.name}
                          className="w-9 h-12 object-contain bg-ysl-dark p-1" />
                        <div>
                          <div className="text-text-light">{p.name}</div>
                          <div className="text-[9px] text-text-muted mt-0.5">{p.concentration}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[10px] text-text border-b border-border-subtle">{p.family}</td>
                    <td className="px-4 py-3.5 text-[10px] text-text border-b border-border-subtle">From ₱{p.base_price}</td>
                    <td className="px-4 py-3.5 text-[10px] border-b border-border-subtle">
                      <span style={{ color: p.stock <= 3 ? '#c9524c' : p.stock <= 8 ? '#e8a44a' : '#4caf87' }}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="px-4 py-3.5 border-b border-border-subtle">
                      <span className={`inline-block px-3 py-1 text-[8px] tracking-[0.2em] uppercase ${
                        p.available
                          ? 'bg-status-success/[0.12] text-status-success border border-status-success/20'
                          : 'bg-status-danger/[0.12] text-status-danger border border-status-danger/20'
                      }`}>
                        {p.available ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 border-b border-border-subtle">
                      <div className="flex gap-2 items-center">
                        <button onClick={() => openEdit(p)}
                          className="text-[9px] tracking-[0.2em] uppercase text-text-muted px-3 py-1.5 border border-transparent hover:text-gold hover:border-gold/20 transition-colors">
                          Edit
                        </button>
                        <button onClick={() => handleToggle(p.id)}
                          className="text-[9px] tracking-[0.2em] uppercase text-text-muted px-3 py-1.5 border border-transparent hover:text-gold hover:border-gold/20 transition-colors">
                          Toggle
                        </button>
                        <button onClick={() => handleDelete(p.id)}
                          className="text-[9px] tracking-[0.2em] uppercase text-text-muted px-3 py-1.5 border border-transparent hover:text-status-danger hover:border-status-danger/20 transition-colors">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination links={products.links} className="mt-6" />
        </div>
      </div>

      {/* Add Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)}>
        <h3 className="font-display text-[26px] text-text-light mb-6">Add New Product</h3>
        <FormFields form={addForm} setForm={setAddForm} families={families} imageKeys={imageKeys} showImageSelect />
        <div className="flex gap-3 mt-4">
          <button onClick={handleAdd} className="bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase px-6 py-2.5">
            Save Product
          </button>
          <button onClick={() => setShowAddModal(false)} className="border border-gold/[0.35] text-gold-light font-body text-[9px] tracking-[0.28em] uppercase px-6 py-2.5">
            Cancel
          </button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editProduct} onClose={() => setEditProduct(null)}>
        <h3 className="font-display text-[26px] text-text-light mb-6">Edit Product</h3>
        <FormFields form={editForm} setForm={setEditForm} families={families} />
        <div className="flex gap-3 mt-4">
          <button onClick={handleEdit} className="bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase px-6 py-2.5">
            Update
          </button>
          <button onClick={() => setEditProduct(null)} className="border border-gold/[0.35] text-gold-light font-body text-[9px] tracking-[0.28em] uppercase px-6 py-2.5">
            Cancel
          </button>
        </div>
      </Modal>
    </MainLayout>
  );
}

function FormFields({ form, setForm, families, imageKeys, showImageSelect = false }) {
  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const updateSize = (index, field, value) => {
    const updated = [...(form.sizes || [])];
    updated[index] = { ...updated[index], [field]: value };
    setForm((prev) => ({ ...prev, sizes: updated }));
  };

  const addSize = () => {
    setForm((prev) => ({ ...prev, sizes: [...(prev.sizes || []), { ml: '', price: '' }] }));
  };

  const removeSize = (index) => {
    const updated = (form.sizes || []).filter((_, i) => i !== index);
    setForm((prev) => ({ ...prev, sizes: updated }));
  };

  return (
    <>
      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Product Name</label>
        <input type="text" value={form.name} onChange={handleChange('name')} placeholder="e.g. Y Eau Fraîche"
          className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none transition-colors" />
      </div>
      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Concentration</label>
        <input type="text" value={form.concentration} onChange={handleChange('concentration')} placeholder="e.g. Eau de Toilette"
          className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none transition-colors" />
      </div>
      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Category</label>
        <select value={form.family} onChange={handleChange('family')}
          className="w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none appearance-none focus:border-gold transition-colors">
          {families.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      {/* Sizes & Prices */}
      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Sizes & Prices (₱)</label>
        {(form.sizes || []).map((size, i) => (
          <div key={i} className="flex gap-2 mb-2 items-center">
            <input
              type="number" placeholder="ml" value={size.ml}
              onChange={(e) => updateSize(i, 'ml', e.target.value)}
              className="form-focus-glow w-24 bg-ysl-surface border border-border-gold text-text px-3 py-2.5 text-[11px] outline-none transition-colors"
            />
            <input
              type="number" placeholder="Price ₱" value={size.price}
              onChange={(e) => updateSize(i, 'price', e.target.value)}
              className="form-focus-glow flex-1 bg-ysl-surface border border-border-gold text-text px-3 py-2.5 text-[11px] outline-none transition-colors"
            />
            {(form.sizes || []).length > 1 && (
              <button type="button" onClick={() => removeSize(i)}
                className="text-status-danger text-[13px] px-2 hover:opacity-70 transition-opacity">
                ✕
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addSize}
          className="mt-1 text-[9px] tracking-[0.2em] uppercase text-gold border border-gold/30 px-3 py-1.5 hover:border-gold/60 transition-colors">
          + Add Size
        </button>
      </div>

      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Stock (units)</label>
        <input type="number" value={form.stock} onChange={handleChange('stock')} min="0" placeholder="20"
          className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none transition-colors" />
      </div>
      <div className="mb-5">
        <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Description</label>
        <textarea value={form.description} onChange={handleChange('description')} rows={3} placeholder="Fragrance description…"
          className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none transition-colors resize-y" />
      </div>
      {showImageSelect && imageKeys && (
        <div className="mb-5">
          <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Image</label>
          <select value={form.image_key} onChange={handleChange('image_key')}
            className="w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] outline-none appearance-none focus:border-gold transition-colors">
            {imageKeys.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      )}
    </>
  );
}
