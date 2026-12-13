import { Bell } from 'lucide-react';

// Tambahkan prop onView dan onReset
export default function AlarmTable({ alarms, onValidate, onView, onReset }) {
  return (
    <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm flex flex-col overflow-hidden">
      <div className="p-5 border-b flex justify-between items-center bg-slate-50/50">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Bell size={16} className="text-red-500"/> TOTAL ALARM TERDETEKSI: {alarms.length} EVENT
        </h3>
        
        {/* TAMBAHAN: Grup Tombol di Kanan Atas */}
        <div className="flex gap-3">
          <button 
            onClick={onReset} 
            className="text-xs font-semibold text-red-600 hover:text-red-800 border border-red-200 bg-red-50 px-3 py-1.5 rounded transition-colors"
          >
            Reset Data
          </button>
          <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
            Ekspor Log Audit (.CSV)
          </button>
        </div>
      </div>
      
      <div className="p-4 flex gap-2 border-b">
        <select className="text-xs border rounded px-2 py-1 bg-white outline-none focus:border-blue-500">
          <option>Semua Segmen</option><option>Segmen 1</option><option>Segmen 2</option>
        </select>
        <select className="text-xs border rounded px-2 py-1 bg-white outline-none focus:border-blue-500">
          <option>Semua Status</option><option>Menunggu Validasi</option><option>Terbukti</option><option>False Alarm</option>
        </select>
        <div className="ml-auto text-[10px] text-slate-500 flex items-center">Menampilkan {alarms.length} riwayat alarm</div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 font-semibold border-b">
            <tr>
              <th className="p-3">ID & WAKTU</th><th className="p-3">SEGMEN</th><th className="p-3">DEBIT A</th>
              <th className="p-3">DEBIT B</th><th className="p-3">SELISIH</th><th className="p-3">STATUS</th><th className="p-3">AKSI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {alarms.map((alarm, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50">
                <td className="p-3">
                  <p className="font-bold text-slate-800">{alarm.id}</p>
                  <p className="text-[10px] text-slate-500">{alarm.time}</p>
                </td>
                <td className="p-3 font-semibold text-slate-700">{alarm.segment}</td>
                <td className="p-3 text-blue-600 font-semibold">{alarm.sensorA} mL/min</td>
                <td className="p-3 text-slate-500">{alarm.sensorB} mL/min</td>
                <td className="p-3 text-red-500 font-bold">{alarm.diff} mL/min</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold ${alarm.status === 'Menunggu Validasi' ? 'bg-yellow-100 text-yellow-700' : alarm.status === 'Kebocoran Terbukti' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {alarm.status}
                  </span>
                </td>
                <td className="p-3">
                  {alarm.status === 'Menunggu Validasi' ? (
                    <button onClick={() => onValidate(alarm)} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded font-semibold text-[10px] transition-colors">Validasi Alarm</button>
                  ) : (
                    <button onClick={() => onView(alarm)} className="border border-slate-300 hover:bg-slate-100 text-slate-700 px-3 py-1.5 rounded font-semibold text-[10px] transition-colors">Lihat Berita Acara</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}