export const SEGMENTS = [
  { id: 1, name: 'Pipa Primer A', location: 'Inlet Reservoir → Stasiun Booster', flowA: 15.0, flowB: 11.5, threshold: 2.0, status: 'leak' },
  { id: 2, name: 'Pipa Sekunder B', location: 'Booster Pump → Zona Industri', flowA: 14.0, flowB: 13.8, threshold: 2.0, status: 'normal' },
  { id: 3, name: 'Pipa Tersier C', location: 'Booster Pump → Pemukiman', flowA: 18.0, flowB: 15.0, threshold: 2.0, status: 'leak' },
];

export const INITIAL_ALARMS = [
  { id: 'ALM-2025-092', time: 'Hari ini • 14:32:10 WIB', segment: 'Segmen 1', sensorA: 15.0, sensorB: 11.5, diff: 3.5, status: 'Menunggu Validasi' },
  { id: 'ALM-2025-091', time: 'Hari ini • 13:15:44 WIB', segment: 'Segmen 3', sensorA: 18.0, sensorB: 15.0, diff: 3.0, status: 'Menunggu Validasi' },
  { id: 'ALM-2025-090', time: 'Hari ini • 09:40:12 WIB', segment: 'Segmen 1', sensorA: 16.2, sensorB: 13.6, diff: 2.6, status: 'Menunggu Validasi' },
  { id: 'ALM-2025-089', time: 'Kemarin • 17:20:05 WIB', segment: 'Segmen 1', sensorA: 15.5, sensorB: 11.8, diff: 3.7, status: 'Kebocoran Terbukti' },
  { id: 'ALM-2025-088', time: '22 Okt 2024 • 11:05:22 WIB', segment: 'Segmen 2', sensorA: 14.9, sensorB: 12.7, diff: 2.2, status: 'False Alarm' },
  { id: 'ALM-2025-087', time: '21 Okt 2024 • 04:12:00 WIB', segment: 'Segmen 3', sensorA: 17.8, sensorB: 14.1, diff: 3.7, status: 'Kebocoran Terbukti' },
];