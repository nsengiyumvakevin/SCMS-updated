import { useEffect, useState } from 'react';
import { api } from '../services/api';

const ShipmentPage = ({ token }) => {
  const [shipmentCode, setShipmentCode] = useState('');
  const [shipmentName, setShipmentName] = useState('');
  const [shipmentDate, setShipmentDate] = useState('');
  const [shipmentStatus, setShipmentStatus] = useState('Pending');
  const [destination, setDestination] = useState('');
  const [supplierId, setSupplierId] = useState('');
  const [suppliers, setSuppliers] = useState([]);
  const [message, setMessage] = useState('');

  const client = api(token);

  const loadSuppliers = async () => {
    try {
      const response = await client.get('/suppliers');
      setSuppliers(response.data);
      if (response.data.length > 0) {
        setSupplierId(response.data[0]._id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const submitShipment = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await client.post('/shipments', { shipmentCode, shipmentName, shipmentDate, shipmentStatus, destination, supplierId });
      setMessage('Shipment created successfully');
      setShipmentCode('');
      setShipmentName('');
      setShipmentDate('');
      setShipmentStatus('Pending');
      setDestination('');
    } catch (error) {
      setMessage('Failed to create shipment');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">New Shipment</h2>
        <p className="mt-2 text-sm text-slate-500">Capture shipment details and connect to a supplier.</p>
        <form onSubmit={submitShipment} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input value={shipmentCode} onChange={(e) => setShipmentCode(e.target.value)} placeholder="Shipment Code" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <input value={shipmentName} onChange={(e) => setShipmentName(e.target.value)} placeholder="Shipment Name" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <input type="date" value={shipmentDate} onChange={(e) => setShipmentDate(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <select value={shipmentStatus} onChange={(e) => setShipmentStatus(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3">
            <option>Pending</option>
            <option>In Transit</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
          <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination" className="rounded-2xl border border-slate-300 px-4 py-3 sm:col-span-2" />
          <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3 sm:col-span-2" required>
            {suppliers.map((supplier) => (
              <option key={supplier._id} value={supplier._id}> {supplier.supplierName} ({supplier.supplierCode}) </option>
            ))}
          </select>
          <button type="submit" className="sm:col-span-2 rounded-2xl bg-slate-800 px-6 py-3 text-white hover:bg-slate-900">Save Shipment</button>
        </form>
        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Supplier Availability</h2>
        <p className="mt-2 text-sm text-slate-500">Suppliers are required before creating shipments.</p>
        <ul className="mt-4 space-y-3">
          {suppliers.map((supplier) => (
            <li key={supplier._id} className="rounded-2xl border border-slate-200 p-4">
              <p className="font-semibold">{supplier.supplierName}</p>
              <p className="text-sm text-slate-500">{supplier.supplierCode}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ShipmentPage;
