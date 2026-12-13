import { Cpu } from 'lucide-react';
import { useAlarmStats } from '../../hooks/useAlarmStats';

export default function AccuracyChart({ stats }) {
  const { getPrecisionLabel } = useAlarmStats([]);
  const label = getPrecisionLabel(stats.precision);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (stats.precision / 100) * circumference;

  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col items-center">
      <h3 className="text-sm font-bold text-slate-800 w-full mb-4 flex items-center gap-2">
        <Cpu size={16} className="text-blue-600"/> Analisis Presisi Sensor
      </h3>
      <div className="relative w-40 h-40 flex items-center justify-center my-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="80" cy="80" r="70" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
          <circle cx="80" cy="80" r="70" stroke="#10b981" strokeWidth="12" fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-extrabold text-green-600">{stats.precision}%</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded mt-1 ${label.color}`}>{label.text}</span>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 text-center mb-6">Tingkat akurasi peringatan dini memenuhi standar ISO 24516-1.</p>
      <div className="w-full grid grid-cols-3 gap-2 mb-4">
        <div className="bg-slate-50 p-2 rounded text-center">
          <p className="text-[10px] text-slate-500 font-semibold uppercase">Total</p>
          <p className="text-lg font-bold text-slate-800">{stats.total}</p>
        </div>
        <div className="bg-green-50 p-2 rounded text-center">
          <p className="text-[10px] text-green-600 font-semibold uppercase">Terbukti</p>
          <p className="text-lg font-bold text-green-700">{stats.confirmed}</p>
        </div>
        <div className="bg-red-50 p-2 rounded text-center">
          <p className="text-[10px] text-red-600 font-semibold uppercase">False</p>
          <p className="text-lg font-bold text-red-700">{stats.falseAlarm}</p>
        </div>
      </div>
      <div className="w-full">
        <div className="flex justify-between text-[10px] font-bold mb-1">
          <span className="text-slate-600">Distribusi Validasi</span>
          <span className="text-slate-400">{stats.confirmed + stats.falseAlarm} Tervalidasi</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full flex overflow-hidden">
          <div className="bg-green-500 h-full" style={{ width: `${(stats.confirmed/stats.total)*100}%` }}></div>
          <div className="bg-red-500 h-full" style={{ width: `${(stats.falseAlarm/stats.total)*100}%` }}></div>
          <div className="bg-yellow-400 h-full" style={{ width: `${(stats.pending/stats.total)*100}%` }}></div>
        </div>
        <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-medium">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span>Terbukti</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span>False</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400"></span>Menunggu</span>
        </div>
      </div>
    </div>
  );
}