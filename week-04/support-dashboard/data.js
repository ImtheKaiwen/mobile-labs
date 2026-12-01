export const initialTickets = [
  { id: 'TLP-1001', title: 'Bilgisayar açılmıyor', category: 'Bilgisayar', unit: 'Öğrenci İşleri', priority: 'Yüksek', status: 'Açık' },
  { id: 'TLP-1002', title: 'Yazıcı bağlantı sorunu', category: 'Yazıcı', unit: 'Personel Daire Başkanlığı', priority: 'Orta', status: 'İşlemde' },
  { id: 'TLP-1003', title: 'İnternet bağlantısı kesildi', category: 'İnternet', unit: 'Kütüphane', priority: 'Yüksek', status: 'Açık' },
  { id: 'TLP-1004', title: 'Ofis yazılımı hata veriyor', category: 'Yazılım', unit: 'Muhasebe', priority: 'Düşük', status: 'Tamamlandı' },
  { id: 'TLP-1005', title: 'Bilgisayar çok yavaş', category: 'Bilgisayar', unit: 'Mühendislik Fakültesi', priority: 'Orta', status: 'İşlemde' },
  { id: 'TLP-1006', title: 'Yazıcı kağıt sıkıştırıyor', category: 'Yazıcı', unit: 'Rektörlük', priority: 'Düşük', status: 'Tamamlandı' },
  { id: 'TLP-1007', title: 'Kablosuz ağ çalışmıyor', category: 'İnternet', unit: 'Merkezi Derslikler', priority: 'Yüksek', status: 'Açık' },
  { id: 'TLP-1008', title: 'Program lisans sorunu', category: 'Yazılım', unit: 'Bilgi İşlem', priority: 'Orta', status: 'İşlemde' },
];

export const STATUS_COLORS = { Açık: '#dc2626', İşlemde: '#d97706', Tamamlandı: '#16a34a' };
export const PRIORITY_COLORS = { Yüksek: '#dc2626', Orta: '#d97706', Düşük: '#16a34a' };
export const PRIORITY_ORDER = { Yüksek: 0, Orta: 1, Düşük: 2 };
export const CATEGORY_ICONS = {
  Bilgisayar: 'desktop-outline',
  Yazıcı: 'print-outline',
  İnternet: 'wifi-outline',
  Yazılım: 'code-slash-outline',
};
