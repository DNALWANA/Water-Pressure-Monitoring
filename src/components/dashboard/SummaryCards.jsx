import { Droplets, Bell, AlertTriangle } from 'lucide-react';

const Card = ({ title, value, desc, icon, color, isBordered, subtext }) => {
  const colors = { blue: 'bg-blue-50 text-blue-600', red: 'bg-red-50 text-red-600', orange: 'bg-orange-50 text-orange-600', green: 'bg-green-50 text-green-600' };
  const border = isBordered ? 'border-2 border-red-500' : 'border border-slate-200';
  return (
    <div className={`bg-white p-5 rounded-xl shadow-sm ${border} flex flex-col justify-between`}>
      <div className="flex justify-between items-start mb-2">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{title}</p>
        <div className={`p-2 rounded-lg ${colors[color]}`}>{icon}</div>
      </div>
      <h4 className="text-2xl font-extrabold text-slate-800 mb-1">{value}</h4>
      <p className="text-[11px] text-slate-500">{desc}</p>
      {subtext && <p className={`text-[10px] font-bold mt-2 ${color === 'red' ? 'text-red-500' : color === 'orange' ? 'text-orange-500' : 'text-green-500'}`}>{subtext}</p>}
    </div>
  );
};

export default function SummaryCards({ stats, alarms = [] }) {
  // 1. Menghitung alarm yang terjadi hari ini
  const alarmHariIni = alarms.filter(a => a.time.includes('Hari ini')).length;

  // 2. TAMBAHAN: Menghitung kebocoran aktif (alarm yang belum divalidasi)
  const activeLeaks = alarms.filter(a => a.status === 'Menunggu Validasi').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card 
        title="TOTAL SEGMEN PIPA" 
        value="1 Segmen" 
        desc="Total segmen dipantau aktif 24/7" 
        icon={<Droplets size={20}/>} 
        color="blue" 
      />
      
      <Card 
        title="TOTAL ALARM TERDETEKSI" 
        value={`${stats.total} Event`} 
        desc="Total selisih debit ≥ ambang batas" 
        icon={<Bell size={20}/>} 
        color="red" 
        isBordered 
        subtext={`+${alarmHariIni} Hari Ini`} 
      />
      
      <Card 
        title="KEBOCORAN AKTIF REAL-TIME" 
        value={`${activeLeaks} Segmen`}
        desc={activeLeaks > 0 ? "Terdapat indikasi kebocoran baru" : "Semua jalur pipa aman"}
        icon={<AlertTriangle size={20}/>} 
        color="orange" 
        subtext={activeLeaks > 0 ? "Segmen 1 aktif peringatan" : "Tidak ada peringatan"} 
      />
    </div>
  );
}