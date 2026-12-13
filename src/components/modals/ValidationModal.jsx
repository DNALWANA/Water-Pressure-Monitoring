import { useState } from 'react';
import { ClipboardCheck, X, FileText, CheckCircle2, XCircle } from 'lucide-react';

export default function ValidationModal({ alarm, onClose, onValidate }) {
  const isViewMode = alarm.mode === 'view';

  // State untuk form
  const [result, setResult] = useState(
    alarm.status === 'Kebocoran Terbukti' ? 'leak' : 
    alarm.status === 'False Alarm' ? 'false' : ''
  );
  
  // Jika mode view, ambil data dari alarm (database). Jika tidak, biarkan kosong.
  const [name, setName] = useState(isViewMode ? (alarm.name || 'Teknisi Lapangan') : '');
  const [notes, setNotes] = useState(isViewMode ? (alarm.notes || '-') : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!result) return alert('Pilih hasil inspeksi terlebih dahulu!');
    const finalStatus = result === 'leak' ? 'Kebocoran Terbukti' : 'False Alarm';
    
    // Kirim nama dan catatan ke App.jsx
    onValidate(alarm.id, finalStatus, name, notes);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* HEADER MODAL */}
        <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            {isViewMode ? <FileText size={18} className="text-blue-600"/> : <ClipboardCheck size={18} className="text-blue-600"/>}
            {isViewMode ? 'Berita Acara Validasi' : 'Formulir Validasi Alarm'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20}/></button>
        </div>

        <div className="p-6 overflow-y-auto">
          
          {/* INFO ALARM */}
          <div className="bg-slate-50 border rounded-lg p-4 mb-5 grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-[10px] text-slate-500 uppercase font-semibold">Alarm ID</p><p className="font-bold">{alarm.id}</p></div>
            <div><p className="text-[10px] text-slate-500 uppercase font-semibold">Segmen</p><p className="font-bold">{alarm.segment}</p></div>
            <div><p className="text-[10px] text-slate-500 uppercase font-semibold">Waktu Deteksi</p><p className="font-medium text-xs">{alarm.time}</p></div>
            <div><p className="text-[10px] text-slate-500 uppercase font-semibold">Selisih Debit</p><p className="font-bold text-red-600">{alarm.diff} mL/min</p></div>
          </div>

          {isViewMode ? (
            /* TAMPILAN BERITA ACARA (HANYA BACA) */
            <div className="space-y-4">
              <div className={`flex items-center gap-3 p-3 border rounded-lg ${alarm.status === 'Kebocoran Terbukti' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                {alarm.status === 'Kebocoran Terbukti' ? <XCircle className="text-red-600" /> : <CheckCircle2 className="text-green-600" />}
                <div>
                  <p className={`text-xs font-semibold ${alarm.status === 'Kebocoran Terbukti' ? 'text-red-700' : 'text-green-700'}`}>Status Validasi Akhir</p>
                  <p className={`font-bold ${alarm.status === 'Kebocoran Terbukti' ? 'text-red-800' : 'text-green-800'}`}>{alarm.status}</p>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-bold text-slate-700 mb-1">Nama Teknisi Pemeriksa</p>
                {/* Tampilkan nama dari state alarm */}
                <div className="text-sm border p-2.5 rounded-lg bg-slate-50 text-slate-700">{name}</div>
              </div>
              
              <div>
                <p className="text-xs font-bold text-slate-700 mb-1">Catatan Temuan Lapangan</p>
                {/* Tampilkan catatan dari state alarm */}
                <div className="text-sm border p-2.5 rounded-lg bg-slate-50 text-slate-700 min-h-24">{notes}</div>
              </div>

              <div className="pt-4 flex justify-end border-t mt-6">
                <button onClick={onClose} className="px-5 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-900 transition-colors shadow-sm">
                  Tutup Berita Acara
                </button>
              </div>
            </div>
          ) : (
            /* TAMPILAN FORM VALIDASI (INPUT) */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hasil Inspeksi Lapangan <span className="text-red-500">*</span></label>
                <select required value={result} onChange={(e) => setResult(e.target.value)} className="w-full border rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white">
                  <option value="" disabled>-- Pilih Hasil --</option>
                  <option value="leak">Kebocoran Terbukti (Valid)</option>
                  <option value="false">Tidak Ada Kebocoran (False Alarm)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Teknisi Pemeriksa <span className="text-red-500">*</span></label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan nama..." className="w-full border rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Temuan</label>
                <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Deskripsikan kondisi pipa..." className="w-full border rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"></textarea>
              </div>
              <div className="pt-4 flex gap-3 justify-end border-t mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">
                  Simpan Validasi
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}