import { useEffect, useState } from 'react';
import { api } from '../services/api';

const ranges = ['daily', 'weekly', 'monthly'];

const ReportsPage = ({ token }) => {
  const [range, setRange] = useState('daily');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const client = api(token);

  const loadReport = async (selectedRange) => {
    setLoading(true);
    try {
      const response = await client.get(`/reports?range=${selectedRange}`);
      setReport(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReport(range);
  }, [range]);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Reports</h2>
            <p className="mt-2 text-sm text-slate-500">View supplier, shipment, and delivery metrics grouped by time range.</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-100 p-3">
            {ranges.map((value) => (
              <button key={value} onClick={() => setRange(value)} className={value === range ? 'rounded-full bg-slate-800 px-4 py-2 text-sm text-white' : 'rounded-full px-4 py-2 text-sm text-slate-600 hover:bg-slate-200'}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </button>
            ))}
          </div>
        </div>
        {loading && <p className="mt-4 text-sm text-slate-500">Loading report...</p>}
        {report && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm uppercase tracking-wide text-slate-500">Suppliers</p>
              <p className="mt-3 text-4xl font-semibold">{report.supplierCount}</p>
              <p className="mt-2 text-sm text-slate-500">registered in the selected period</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm uppercase tracking-wide text-slate-500">Shipments</p>
              <p className="mt-3 text-4xl font-semibold">{report.shipmentCount}</p>
              <p className="mt-2 text-sm text-slate-500">created in the selected period</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm uppercase tracking-wide text-slate-500">Deliveries</p>
              <p className="mt-3 text-4xl font-semibold">{report.deliveryCount}</p>
              <p className="mt-2 text-sm text-slate-500">recorded in the selected period</p>
            </div>
          </div>
        )}
      </section>

      {report && (
        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold">Recent Shipments</h3>
          <div className="mt-4 space-y-4">
            {report.shipments.map((shipment) => (
              <div key={shipment._id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{shipment.shipmentName}</p>
                    <p className="text-sm text-slate-500">{shipment.shipmentCode}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{shipment.shipmentStatus}</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <p className="text-sm text-slate-500">Supplier: {shipment.supplier?.supplierName || 'N/A'}</p>
                  <p className="text-sm text-slate-500">Date: {new Date(shipment.shipmentDate).toLocaleDateString()}</p>
                  <p className="text-sm text-slate-500">Destination: {shipment.destination || 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {report && (
        <section className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold">Recent Deliveries</h3>
          <div className="mt-4 space-y-3">
            {report.deliveries.map((delivery) => (
              <div key={delivery._id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{delivery.deliveryCode}</p>
                    <p className="text-sm text-slate-500">Shipment: {delivery.shipment?.shipmentName || 'Unknown'}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{delivery.deliveryStatus}</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <p className="text-sm text-slate-500">Delivered: {new Date(delivery.deliveryDate).toLocaleDateString()}</p>
                  <p className="text-sm text-slate-500">Quantity: {delivery.quantityDelivered}</p>
                  <p className="text-sm text-slate-500">Supplier: {delivery.shipment?.supplier?.supplierName || 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ReportsPage;
