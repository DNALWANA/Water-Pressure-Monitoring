import { Wifi } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white px-6 py-4 border-b flex justify-between items-center sticky top-0 z-10 shadow-sm">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded flex items-center gap-1">
            <Wifi size={10}/> IOT TELEMETRY
          </span>
          <span className="text-[10px] text-slate-400">Sistem Pipa Wilayah 1 &gt; Monitoring DNA Terpadu</span>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Monitoring Kebocoran Pipa</h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-slate-700">14:38:09 WIB</p>
          <p className="text-[10px] text-slate-500">24 Okt 2024 • UTC+7</p>
        </div>
        <div className="flex items-center gap-3 border-l pl-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-700">Daffa Alwana</p>
            <p className="text-[10px] text-slate-500">Teknisi Instrumentasi</p>
          </div>
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">DA</div>
        </div>
      </div>
    </header>
  );
}