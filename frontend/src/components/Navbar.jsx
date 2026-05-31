import { NavLink } from 'react-router-dom';

const Navbar = ({ username, onLogout }) => {
  return (
    <header className="bg-slate-800 text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold">SCMS Dashboard</p>
          <p className="text-sm text-slate-300">Signed in as {username}</p>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm">
          <NavLink className={({ isActive }) => isActive ? 'rounded-md bg-slate-600 px-3 py-2' : 'rounded-md px-3 py-2 hover:bg-slate-700'} to="/supplier">Supplier</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'rounded-md bg-slate-600 px-3 py-2' : 'rounded-md px-3 py-2 hover:bg-slate-700'} to="/shipment">Shipment</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'rounded-md bg-slate-600 px-3 py-2' : 'rounded-md px-3 py-2 hover:bg-slate-700'} to="/shipments">Shipments</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'rounded-md bg-slate-600 px-3 py-2' : 'rounded-md px-3 py-2 hover:bg-slate-700'} to="/reports">Reports</NavLink>
          <button onClick={onLogout} className="rounded-md bg-rose-500 px-3 py-2 text-sm text-white hover:bg-rose-600">Logout</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
