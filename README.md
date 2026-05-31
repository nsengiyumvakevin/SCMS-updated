# Supply Chain Management System (SCMS)

## ERD design and relationships

Use pencil and paper to sketch the ERD before implementing. The digital model below follows the required entities and cardinalities.

Entities:
- Supplier(supplierCode PK, supplierName, telephone, address, email)
- Shipment(shipmentCode PK, shipmentName, shipmentDate, shipmentStatus, destination, supplierId FK)
- Delivery(deliveryCode PK, deliveryDate, quantityDelivered, deliveryStatus, shipmentId FK)

Relationships:
- Supplier 1 --- * Shipment
- Shipment 1 --- * Delivery

Foreign keys:
- `Shipment.supplier` references Supplier `_id`
- `Delivery.shipment` references Shipment `_id`

## Project structure

- `backend/` - Node.js + Express API with MongoDB
- `frontend/` - Vite + React + Tailwind + Axios

## Built features

- Login with username/password (`admin` / `password123` seeded)
- Supplier creation and list
- Shipment creation linked to suppliers
- Delivery recording linked to shipments
- Reports page with daily, weekly, monthly views
- Responsive Tailwind UI with menu pages: Supplier, Shipment, Shipments, Reports, Logout

## Setup

1. Install Node packages in both folders:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. Copy `backend/.env.example` to `backend/.env` and update values.
3. Start MongoDB locally or use Atlas.
4. Run backend: `cd backend && npm run dev`
5. Run frontend: `cd frontend && npm run dev`
6. Open `http://localhost:5173`

## Notes

- The ERD should be drawn by hand on plain paper with cardinalities and relationship symbols before using the computer.
- The backend seeds a default user on first start.
