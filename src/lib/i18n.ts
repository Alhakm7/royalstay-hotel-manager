import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
const resources = {
  en: {
    translation: {
      nav: {
        home: "Dashboard",
        rooms: "Rooms",
        bookings: "Bookings",
        guests: "Guests",
        operations: "Operations",
        more: "More",
        settings: "Settings"
      },
      status: {
        available: "Available",
        occupied: "Occupied",
        cleaning: "Cleaning",
        maintenance: "Maintenance"
      },
      dashboard: {
        availableRooms: "Available Rooms",
        occupiedRooms: "Occupied",
        todayBookings: "Today's Bookings",
        dailyRevenue: "Daily Revenue",
        weeklyRevenue: "Weekly Revenue"
      },
      operations: {
        tasks: "Tasks",
        priority: "Priority",
        revenue: "Revenue",
        high: "High",
        medium: "Medium",
        low: "Low"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: "لوحة التحكم",
        rooms: "الغرف",
        bookings: "الحجوزات",
        guests: "الضيوف",
        operations: "العمليات",
        more: "المزيد",
        settings: "الإعدادات"
      },
      status: {
        available: "متاح",
        occupied: "مشغول",
        cleaning: "تنظيف",
        maintenance: "صيانة"
      },
      dashboard: {
        availableRooms: "الغرف المتاحة",
        occupiedRooms: "مشغول",
        todayBookings: "حجوزات اليوم",
        dailyRevenue: "الإيرادات اليومية",
        weeklyRevenue: "نظرة عامة على الإيرادات"
      },
      operations: {
        tasks: "المهام",
        priority: "الأولوية",
        revenue: "الإيرادات",
        high: "مرتفع",
        medium: "متوسط",
        low: "منخفض"
      }
    }
  },
  tr: {
    translation: {
      nav: {
        home: "Panel",
        rooms: "Odalar",
        bookings: "Rezervasyonlar",
        guests: "Misafirler",
        operations: "Operasyonlar",
        more: "Daha Fazla",
        settings: "Ayarlar"
      },
      status: {
        available: "Müsait",
        occupied: "Dolu",
        cleaning: "Temizlik",
        maintenance: "Bakım"
      },
      dashboard: {
        availableRooms: "Müsait Odalar",
        occupiedRooms: "Dolu",
        todayBookings: "Bugünkü Rezervasyonlar",
        dailyRevenue: "Günlük Gelir",
        weeklyRevenue: "Haftalık Gelir"
      },
      operations: {
        tasks: "Görevler",
        priority: "Öncelik",
        revenue: "Gelir",
        high: "Yüksek",
        medium: "Orta",
        low: "Düşük"
      }
    }
  }
};
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });
export default i18n;