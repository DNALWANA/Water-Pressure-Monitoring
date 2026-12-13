import { Waves, Building2, Home, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';

const PipelineRow = ({ segNumber, title, sourceLabel, destLabel, type, flowA, flowB, sourceIcon, destIcon }) => {
  const isLeak = type === 'leak';
  const diff = Math.abs(flowA - flowB).toFixed(1);
  const threshold = 2.0;

  return (
    <div className="mb-6 last:mb-0 relative">
      {/* Header Segmen (Label & Status Kanan) */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <span className={`px-2 py-1 text-[10px] font-bold rounded ${isLeak ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            SEGMEN 0{segNumber}
          </span>
          <span className="text-sm font-semibold text-slate-700">{title}</span>
        </div>
        <div className={`text-[11px] font-bold flex items-center gap-1 ${isLeak ? 'text-red-600' : 'text-green-600'}`}>
          {isLeak ? (
            <><AlertTriangle size={12}/> Indikasi Kebocoran: -{diff} mL/min</>
          ) : (
            <><CheckCircle2 size={12}/> Normal (Selisih {diff} mL/min)</>
          )}
        </div>
      </div>

      {/* Jalur Pipa Utama */}
      <div className="flex items-center justify-between px-2 gap-2">
        
        {/* Node Sumber (Kiri) */}
        <div className="flex flex-col items-center gap-2 w-24 shrink-0">
          <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center text-white shadow-md">
            {sourceIcon}
          </div>
          <span className="text-[10px] font-bold text-slate-600 text-center leading-tight">{sourceLabel}</span>
        </div>

        {/* Garis Pipa (Kiri - Sebelum Sensor A) */}
        <div className="flex-1 h-2 bg-slate-100 rounded-full relative">
           <div className="h-full bg-blue-600 rounded-full w-full"></div>
        </div>

        {/* Node Sensor A */}
        <div className="flex flex-col items-center shrink-0 z-10">
          <div className="bg-blue-600 text-white px-3 py-1.5 rounded-md flex flex-col items-center shadow-sm border-2 border-white">
            <span className="text-[9px] font-medium opacity-90">FLOW SENSOR A</span>
          </div>
          <span className="text-[9px] text-slate-500 mt-1 font-medium">YF-S201 (A{segNumber})</span>
        </div>

        {/* Garis Pipa (Kanan - Antara Sensor A & B) */}
        <div className="flex-1 h-2 relative flex items-center">
          {isLeak ? (
            <>
              {/* Garis Putus-putus Merah untuk Kebocoran */}
              <div className="w-full border-t-2 border-dashed border-red-500"></div>
              {/* Label Bocor Melayang */}
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-red-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-md z-10 flex items-center gap-1">
                <AlertTriangle size={10}/> BOCOR -{diff} mL/min
              </div>
            </>
          ) : (
            <>
              {/* Garis Hijau Penuh untuk Normal */}
              <div className="w-full h-full bg-green-200 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-[9px] font-semibold text-green-700 bg-green-100/80 px-2 py-0.5 rounded whitespace-nowrap">
                Pipa Kondisi Baik • Fluktuasi Wajar
              </div>
            </>
          )}
        </div>

        {/* Node Sensor B */}
        <div className="flex flex-col items-center shrink-0 z-10">
          <div className="bg-slate-700 text-white px-3 py-1.5 rounded-md flex flex-col items-center shadow-sm border-2 border-white">
            <span className="text-[9px] font-medium opacity-90">FLOW SENSOR B</span>
          </div>
          <span className="text-[9px] text-slate-500 mt-1 font-medium">YF-S201 (B{segNumber})</span>
        </div>

        {/* Garis Pipa (Kanan - Setelah Sensor B) */}
        <div className="flex-1 h-2 bg-slate-100 rounded-full relative">
           <div className={`h-full rounded-full w-full ${isLeak ? 'bg-red-500' : 'bg-slate-700'}`}></div>
        </div>

        {/* Node Tujuan (Kanan) */}
        <div className="flex flex-col items-center gap-2 w-24 shrink-0">
          <div className="w-12 h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 shadow-sm">
            {destIcon}
          </div>
          <span className="text-[10px] font-bold text-slate-600 text-center leading-tight">{destLabel}</span>
        </div>

      </div>
    </div>
  );
};

export default function PipelineDiagram({ segments }) {
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      {/* Header Diagram */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Activity size={18} className="text-blue-600"/> Diagram Skematik Alur Hidrolik Terintegrasi
          </h3>
          <p className="text-xs text-slate-500 mt-1">Topologi Sensor Aliran Turbin YF-S201 pada DMA Wilayah 01</p>
        </div>
        
        {/* Legenda Warna */}
        <div className="hidden md:flex items-center gap-4 text-[10px] font-semibold text-slate-600">
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Sensor Flow A (Inlet)</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Sensor Flow B (Outlet)</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400"></span> Titik Kebocoran Fisik</div>
        </div>
      </div>

      <div className="space-y-2">
        {segments.map((seg) => {
          // Menentukan icon berdasarkan ID segmen agar sesuai foto
          let sIcon = <Waves size={20} />;
          let dIcon = <Waves size={20} />;
          
          if (seg.id === 1) {
            sIcon = <Waves size={20} />;
            dIcon = <Waves size={20} />;
          } else if (seg.id === 2) {
            sIcon = <Waves size={20} />;
            dIcon = <Building2 size={20} />;
          } else if (seg.id === 3) {
            sIcon = <Waves size={20} />;
            dIcon = <Home size={20} />;
          }

          return (
            <PipelineRow 
              key={seg.id}
              segNumber={seg.id}
              title={seg.location}
              type={seg.status}
              flowA={seg.flowA}
              flowB={seg.flowB}
              sourceLabel={seg.id === 1 ? 'Inlet Sumber' : 'Stasiun Booster'}
              destLabel={seg.id === 1 ? 'Stasiun Booster' : seg.id === 2 ? 'Zona Industri' : 'Pemukiman'}
              sourceIcon={sIcon}
              destIcon={dIcon}
            />
          );
        })}
      </div>
    </div>
  );
}