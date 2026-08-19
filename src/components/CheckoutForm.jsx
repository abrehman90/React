// CheckoutForm.jsx
import React, { useState } from 'react';

const CheckoutForm = ({ totalAmount, onOrderSubmit }) => {
  const [formData, setFormData] = useState({ name: '', address: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.address.trim()) {
      alert('Meharbani farma kar tamam fields fill karein!');
      return;
    }
    onOrderSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
        Checkout Form
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Ali Ahmed"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Shipping Address</label>
          <textarea
            rows="2"
            name="address"
            placeholder="e.g. House #12, Street 4, Lahore"
            value={formData.address}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150"
        >
          Pay & Place Order (Rs. {totalAmount.toLocaleString()})
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;