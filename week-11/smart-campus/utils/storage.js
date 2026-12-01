import AsyncStorage from '@react-native-async-storage/async-storage';
import { deletePhoto } from './photos';

const STORAGE_KEY = 'campus_reports';

export async function getReports() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

const writeReports = (reports) => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reports));

export async function addReport(report) {
  await writeReports([report, ...(await getReports())]);
}

export async function getReport(id) {
  return (await getReports()).find((item) => item.id === id);
}

export async function updateReportStatus(id, status) {
  const reports = await getReports();
  await writeReports(reports.map((item) => (item.id === id ? { ...item, status } : item)));
}

export async function deleteReport(id) {
  const reports = await getReports();
  const removed = reports.find((item) => item.id === id);
  await writeReports(reports.filter((item) => item.id !== id));
  if (removed?.photo) await deletePhoto(removed.photo);
}
