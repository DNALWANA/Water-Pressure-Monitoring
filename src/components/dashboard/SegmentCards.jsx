import { Clock, ChevronRight } from 'lucide-react';

const SegmentCard = ({ data }) => {
  const isLeak = data.status === 'leak';
  const diff = Math.abs(data.flowA - data.flowB);
  const percent = (data.flowA / (data.flowA + data.flowB)) * 100;

  return (
    <div className={`bg-white rounded-xl shadow-sm border p-5 flex flex-col gap-4 border-t-4 ${isLeak ? 'border-t-red-500' : 'border-t-green-500'}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
            <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px]">{data.id}</span> 
            Segmen 0{data.id}: {data.name}
          </p>
          <p className="text-[10px] text-slate-500 mt-1">{data.location}</p>
        </div>
        <span className={`px-2 py-1 rounded text-[10px] font-bold ${isLeak ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
          {isLeak ? 'INDIKASI KEBOCORAN' : 'NORMAL'}
        </span>
      </div>

      <div className="bg-slate-50 p-3 rounded-lg flex justify-between">
        <div>
          <p className="text-[10px] text-slate-500 font-semibold uppercase">Flow A (Masuk)</p>
          <p className="text-lg font-bold text-blue-600">{data.flowA.toFixed(1)} <span className="text-xs text-slate-500 font-normal">mL/min</span></p>
          <p className="text-[9px] text-slate-400 mt-0.5">Sensor YF-S201 #0{data.id*2-1}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-semibold uppercase">Flow B (Keluar)</p>
          <p className="text-lg font-bold text-slate-700">{data.flowB.toFixed(1)} <span className="text-xs text-slate-500 font-normal">mL/min</span></p>
          <p className="text-[9px] text-slate-400 mt-0.5">Sensor YF-S201 #0{data.id*2}</p>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-[11px] font-semibold mb-1">
          <span className="text-slate-600">Selisih Aliran (|A - B|):</span>
          <span className={isLeak ? 'text-red-500' : 'text-green-500'}>
            {diff.toFixed(1)} mL/min {isLeak ? '(> 2.0)' : '(< 2.0)'}
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full flex overflow-hidden">
          <div className="bg-blue-500 h-full" style={{ width: `${percent}%` }}></div>
          {isLeak && <div className="bg-red-500 h-full" style={{ width: `${(diff/data.flowA)*100}%` }}></div>}
        </div>
      </div>

      <div className="flex justify-between items-center mt-2 pt-3 border-t border-dashed">
        <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10}/> Baru saja</span>
      </div>
    </div>
  );
};

export default function SegmentCards({ segments }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-blue-600 rounded-full"></span> Telemetri Segmen Pipa Individual
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {segments.map(seg => <SegmentCard key={seg.id} data={seg} />)}
      </div>
    </div>
  );
}