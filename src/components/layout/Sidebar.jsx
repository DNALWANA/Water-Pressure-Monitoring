import { useState } from 'react';
import { Shield, LayoutDashboard, Activity, Bell, ClipboardCheck, Cpu, Settings } from 'lucide-react';

const NavItem = ({ icon, label, isActive, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors text-sm font-medium ${
      isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon} <span>{label}</span>
  </div>
);

export default function Sidebar({ onNavigate }) {
  // Default menu yang aktif saat pertama kali dibuka
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId); // Ubah state agar menu ini jadi biru
    onNavigate(menuId);    // Jalankan scroll ke ID target
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
      <div className="p-5 flex items-center gap-3 border-b border-slate-800">
        <div className="bg-blue-600 p-2 rounded-lg"><Shield size={20} /></div>
        <div>
          <h1 className="font-bold text-sm tracking-wide">PIPEGUARD</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Industrial SCADA</p>
        </div>
      </div>

      <div className="mx-4 mt-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        <div>
          <p className="text-xs font-semibold text-slate-200">Sim/Y1 (ESP32-Live)</p>
          <p className="text-[10px] text-slate-400">Port 8883 • QoS 1 Active</p>
        </div>
      </div>

      <nav className="flex-1 mt-6 px-2 space-y-1 overflow-y-auto">
        {/* Dashboard */}

        {/* Monitoring Segmen */}
        <NavItem 
          icon={<Activity size={18}/>} 
          label="Monitoring Segmen" 
          isActive={activeMenu === 'dashboard'} 
          onClick={() => handleMenuClick('dashboard')} 
        />

        {/* Riwayat Alarm */}
        <NavItem 
          icon={<Bell size={18}/>} 
          label="Riwayat Alarm" 
          isActive={activeMenu === 'riwayat-alarm'} 
          onClick={() => handleMenuClick('riwayat-alarm')} 
        />

        {/* Validasi Maintenance - ID DIBEDAKAN */}
        <NavItem 
          icon={<ClipboardCheck size={18}/>} 
          label="Validasi Maintenance" 
          isActive={activeMenu === 'validasi-maintenance'} 
          onClick={() => handleMenuClick('validasi-maintenance')} 
        />

        {/* Analisis Akurasi Sensor - ID DIBEDAKAN */}
        <NavItem 
          icon={<Cpu size={18}/>} 
          label="Analisis Akurasi Sensor" 
          isActive={activeMenu === 'analisis-akurasi'} 
          onClick={() => handleMenuClick('analisis-akurasi')} 
        />
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500"></span> DNA Gateway #04 ONLINE
      </div>
    </aside>
  );
}