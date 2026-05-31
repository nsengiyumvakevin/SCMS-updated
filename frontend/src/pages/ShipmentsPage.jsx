import { useEffect, useState } from 'react';
import { api } from '../services/api';

const ShipmentsPage = ({ token }) => {
  const [shipments, setShipments] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [message, setMessage] = useState('');
  const [deliveryCode, setDeliveryCode] = useState('');
  const [shipmentId, setShipmentId] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [quantityDelivered, setQuantityDelivered] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState('Pending');

  const client = api(token);

  const loadData = async () => {
    try {
      const [shipRes, delRes] = await Promise.all([client.get('/shipments'), client.get('/deliveries')]);
      setShipments(shipRes.data);
      setDeliveries(delRes.data);
      if (shipRes.data.length > 0) {
        setShipmentId(shipRes.data[0]._id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitDelivery = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await client.post('/deliveries', { deliveryCode, shipmentId, deliveryDate, quantityDelivered: Number(quantityDelivered), deliveryStatus });
      setMessage('Delivery recorded successfully');
      setDeliveryCode('');
      setDeliveryDate('');
      setQuantityDelivered('');
      setDeliveryStatus('Pending');
      loadData();
    } catch (error) {
      setMessage('Failed to record delivery');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Delivery Record</h2>
        <p className="mt-2 text-sm text-slate-500">Record deliveries for created shipments.</p>

        <form onSubmit={submitDelivery} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input value={deliveryCode} onChange={(e) => setDeliveryCode(e.target.value)} placeholder="Delivery Code" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <select value={shipmentId} onChange={(e) => setShipmentId(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3" required>
            {shipments.map((shipment) => (
              <option key={shipment._id} value={shipment._id}>
                {shipment.shipmentName} — {shipment.shipmentCode}
              </option>
            ))}
          </select>
          <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <input value={quantityDelivered} onChange={(e) => setQuantityDelivered(e.target.value)} placeholder="Quantity Delivered" type="number" min="0" className="rounded-2xl border border-slate-300 px-4 py-3" required />
          <select value={deliveryStatus} onChange={(e) => setDeliveryStatus(e.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3 sm:col-span-2">
            <option>Pending</option>
            <option>Shipped</option>
            <option>Received</option>
            <option>Delayed</option>
          </select>
          <button type="submit" className="sm:col-span-2 rounded-2xl bg-slate-800 px-6 py-3 text-white hover:bg-slate-900">Save Delivery</button>
        </form>
        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Shipments and Deliveries</h2>
        <div className="mt-6 space-y-4">
          {shipments.map((shipment) => (
            <div key={shipment._id} className="rounded-3xl border border-slate-200 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{shipment.shipmentName}</p>
                  <p className="text-sm text-slate-500">Code: {shipment.shipmentCode}</p>
                  <p className="text-sm">Supplier: {shipment.supplier?.supplierName || 'Unknown'}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{shipment.shipmentStatus}</span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-slate-500">Date</p>
                  <p>{new Date(shipment.shipmentDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Destination</p>
                  <p>{shipment.destination || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Deliveries</p>
                  <p>{deliveries.filter((d) => d.shipment?._id === shipment._id).length}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ShipmentsPage;
