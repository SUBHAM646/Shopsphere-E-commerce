import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { addProduct } from '../utils/api';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AddProduct() {
  const [form, setForm] = useState({ title: '', price: '', description: '', category: '', rating: '', stock: '' });
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {

    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("price", Number(form.price));
    formData.append("stock", Number(form.stock));
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("rating", Number(form.rating));

    // IMAGE
    formData.append("images", image);

    await addProduct(formData);

    toast.success("Product added!");
    navigate("/admin");

  } catch (err) {
    toast.error(err.response?.data?.message || "Failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 md:py-8">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-indigo-600 text-sm font-medium mb-6 transition-colors">
        <FiArrowLeft size={16} /> Back to Dashboard
      </Link>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Add Product</h2>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Title</label>
          <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹)</label>
            <input type="number" required min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Stock</label>
            <input type="number" required min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all resize-none" />
        </div>
        <div>
  <label className="block text-sm font-medium mb-2">
    Product Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files[0])}
    className="w-full border rounded-lg p-2"
  />
</div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <input type="text" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
              placeholder="e.g. Electronics" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Rating (0-5)</label>
            <input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" />
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 font-semibold text-sm transition-all disabled:opacity-50 shadow-md hover:shadow-lg active:scale-[0.98]">
          {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Adding...</span> : <><FiSave size={18} /> Add Product</>}
        </button>
      </form>
    </div>
  );
}
