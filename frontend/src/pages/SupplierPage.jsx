import { useState, useEffect } from 'react';
import { api } from '../services/api';

const SupplierPage = ({ token }) => {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [suppliers, setSuppliers] = useState([]);
  const [message, setMessage] = useState('');

  const client = api(token);

  const loadSuppliers = async () => {
    try {
      const response = await client.get('/suppliers');
      setSuppliers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      await client.post('/suppliers', { supplierCode: code, supplierName: name, telephone, address, email });
      setMessage('Supplier added successfully');
      setCode('');
      setName('');
      setTelephone('');
      setAddress('');
      setEmail('');
      loadSuppliers();
    } catch (error) {
      setMessage('Failed to save supplier');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Add Supplier</h2>
        <p className="mt-2 text-sm text-slate-500">Record supplier details to support shipments and delivery tracking.</p>
        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Supplier Code" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Supplier Name" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Telephone" className="rounded-2xl border border-slate-300 px-4 py-3" />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="rounded-2xl border border-slate-300 px-4 py-3" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="rounded-2xl border border-slate-300 px-4 py-3 sm:col-span-2" />
          <button type="submit" className="sm:col-span-2 rounded-2xl bg-slate-800 px-6 py-3 text-white hover:bg-slate-900">Save Supplier</button>
        </form>
        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Suppliers</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {suppliers.map((supplier) => (
            <div key={supplier._id} className="rounded-3xl border border-slate-200 p-4 shadow-sm">
              <p className="font-semibold">{supplier.supplierName}</p>
              <p className="text-sm text-slate-500">Code: {supplier.supplierCode}</p>
              <p className="text-sm">Tel: {supplier.telephone || '-'}</p>
              <p className="text-sm">Address: {supplier.address || '-'}</p>
              <p className="text-sm">Email: {supplier.email || '-'}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SupplierPage;
