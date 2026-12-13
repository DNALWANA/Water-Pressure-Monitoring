export const useAlarmStats = (alarms) => {
  const total = alarms.length;
  const confirmed = alarms.filter(a => a.status === 'Kebocoran Terbukti').length;
  const falseAlarm = alarms.filter(a => a.status === 'False Alarm').length;
  const pending = alarms.filter(a => a.status === 'Menunggu Validasi').length;

  const precision = (confirmed + falseAlarm) === 0
    ? 0
    : parseFloat(((confirmed / (confirmed + falseAlarm)) * 100).toFixed(1));

  const getPrecisionLabel = (val) => {
    if (val >= 90) return { text: 'Sangat Baik', color: 'text-green-700 bg-green-100' };
    if (val >= 80) return { text: 'Baik', color: 'text-green-700 bg-green-100' };
    if (val >= 70) return { text: 'Cukup', color: 'text-yellow-700 bg-yellow-100' };
    return { text: 'Perlu Evaluasi', color: 'text-red-700 bg-red-100' };
  };

  return { total, confirmed, falseAlarm, pending, precision, getPrecisionLabel };
};