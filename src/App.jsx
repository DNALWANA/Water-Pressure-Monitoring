import { useState, useEffect } from 'react';
// Import Supabase (Pastikan sudah install: npm install @supabase/supabase-js)
import { createClient } from '@supabase/supabase-js'; 

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import SummaryCards from './components/dashboard/SummaryCards';
import SegmentCards from './components/dashboard/SegmentCards';
import PipelineDiagram from './components/dashboard/PipelineDiagram';
import AccuracyChart from './components/analysis/AccuracyChart';
import AlarmTable from './components/analysis/AlarmTable';
import ValidationModal from './components/modals/ValidationModal';
import { useAlarmStats } from './hooks/useAlarmStats';
import { INITIAL_ALARMS, SEGMENTS } from './data/dummydata';

// ==========================================
// KONFIGURASI SUPABASE (GANTI DENGAN PUNYAMU)
// ==========================================
const supabaseUrl = 'https://bvnwdyiunzmsaryoxfgt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2bndkeWl1bnptc2FyeW94Zmd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNTYzMDUsImV4cCI6MjExMjczMjMwNX0.nOIFAZ_-BROG-sEedHRbAdESi5jw7EOs-OcKpY_zi7k'; // Pastikan disalin FULL
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function App() {
  const [alarms, setAlarms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAlarm, setSelectedAlarm] = useState(null);

  // State untuk data sensor dan status koneksi
  const [mqttData, setMqttData] = useState(null);
  const [mqttConnected, setMqttConnected] = useState(false);

  const stats = useAlarmStats(alarms);

  // ==========================================
  // KONEKSI SUPABASE REALTIME (PENGGANTI MQTT)
  // ==========================================
  useEffect(() => {
    // Dengarkan data baru yang masuk ke tabel 'telemetry'
    const subscription = supabase
      .channel('telemetry-channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'telemetry' },
        (payload) => {
          console.log('Data baru dari Supabase:', payload.new);
          
          // Set status terhubung saat data pertama kali masuk
          setMqttConnected(true); 
          
          // Simpan data ke state agar UI terupdate
          setMqttData(payload.new); 
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('Terhubung ke Supabase Realtime');
          setMqttConnected(true);
        } else {
          setMqttConnected(false);
        }
      });

    // Cleanup saat komponen dibongkar
    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  // ==========================================
  // LOGIKA SIMPAN ALARM REAL-TIME
  // ==========================================
  useEffect(() => {
    // Jika data masuk DAN statusnya "Leak" (Kebocoran)
    if (mqttData && mqttData.status === 'Leak') {
      
      const now = new Date();
      // Cek data alarm terakhir untuk mencegah spam (misal jeda minimal 10 detik)
      const lastAlarm = alarms[0];
      const isDuplicate = lastAlarm && lastAlarm.segment === 'Segmen 1' && 
                          lastAlarm.rawTime && 
                          (now - new Date(lastAlarm.rawTime)) < 10000; 

      if (!isDuplicate) {
        const newAlarm = {
          id: `ALM-${Date.now()}`, // ID unik berdasarkan timestamp
          time: `Hari ini • ${now.toLocaleTimeString('id-ID')} WIB`,
          rawTime: now.toISOString(), // Simpan format ISO untuk cek duplikasi selanjutnya
          segment: 'Segmen 1',
          // Sesuaikan key dengan tabel Supabase kamu (sensor_a, sensor_b, diff)
          sensorA: parseFloat(mqttData.sensor_a) || 0,
          sensorB: parseFloat(mqttData.sensor_b) || 0,
          diff: parseFloat(mqttData.diff) || 0,
          status: 'Menunggu Validasi'
        };

        // Tambahkan alarm baru ke urutan paling atas (index 0)
        setAlarms(prev => [newAlarm, ...prev]);
      }
    }
  }, [mqttData, alarms]);

  // ==========================================
  // SINKRONISASI DATA SENSOR KE UI
  // ==========================================
  const liveSegments = SEGMENTS.map((seg, index) => {
    if (index === 0 && mqttData) {
      return {
        ...seg,
        // Sesuaikan key dengan tabel Supabase kamu (sensor_a, sensor_b)
        flowA: parseFloat(mqttData.sensor_a) || 0,
        flowB: parseFloat(mqttData.sensor_b) || 0,
        status: mqttData.status === 'Leak' ? 'leak' : 'normal',
      };
    }
    return seg;
  });

  const handleOpenModal = (alarm, mode = 'validate') => {
    setSelectedAlarm({ ...alarm, mode: mode });
    setIsModalOpen(true);
  };

  const handleValidate = (id, finalStatus, technicianName, technicianNotes) => {
    setAlarms(prev => prev.map(a => 
      a.id === id 
        ? { ...a, status: finalStatus, name: technicianName, notes: technicianNotes } 
        : a
    ));
    setIsModalOpen(false);
  };

  const handleResetAlarms = () => {
    if (window.confirm("Apakah Anda yakin ingin mereset semua riwayat alarm?")) {
      setAlarms([]);
    }
  };

  const handleNavigate = (sectionId) => {
    const element = document.getElementById(sectionId);
    const mainContainer = document.getElementById('main-scroll-area');
    
    if (element && mainContainer) {
      const elementPosition = element.getBoundingClientRect().top;
      const containerPosition = mainContainer.getBoundingClientRect().top;
      const offsetPosition = elementPosition - containerPosition + mainContainer.scrollTop - 20;

      mainContainer.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      <Sidebar onNavigate={handleNavigate} />

      <main id="main-scroll-area" className="flex-1 flex flex-col overflow-y-auto relative scroll-smooth">
        
        <Header />

        <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          
          <div id="dashboard" className="pt-2">
            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-2 rounded-lg text-xs flex items-center justify-between">
              <span className="flex items-center gap-2">
                SCADA Monitoring Hydrology — IoT Gateway: 
                <span className={mqttConnected ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                  {mqttConnected ? " Terhubung (Live)" : " Terputus (Dummy)"}
                </span>
              </span>
              <span className="font-semibold cursor-pointer hover:underline flex items-center gap-1">SINKRONISASI 16:24:15 WIB</span>
            </div>

            <div className="mt-6">
              <SummaryCards stats={stats} alarms={alarms} />
            </div>
          </div>

          <div id="monitoring-segmen" className="scroll-mt-24">
            <SegmentCards segments={liveSegments} />
          </div>

          <PipelineDiagram segments={liveSegments} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div id="analisis-akurasi" className="lg:col-span-1 scroll-mt-24">
              <AccuracyChart stats={stats} />
            </div>
            
            <div id="riwayat-alarm" className="lg:col-span-2 scroll-mt-24">
              <div id="validasi-maintenance">
                <AlarmTable 
                  alarms={alarms} 
                  onValidate={(alarm) => handleOpenModal(alarm, 'validate')} 
                  onView={(alarm) => handleOpenModal(alarm, 'view')} 
                  onReset={handleResetAlarms} 
                />
              </div>
            </div>
          </div>

        </div>
      </main>

      {isModalOpen && selectedAlarm && (
        <ValidationModal 
          alarm={selectedAlarm} 
          onClose={() => setIsModalOpen(false)} 
          onValidate={handleValidate} 
        />
      )}
    </div>
  );
}