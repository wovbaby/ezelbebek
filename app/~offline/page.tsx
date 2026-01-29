import { WifiOff } from "lucide-react";

export const metadata = {
  title: "Çevrimdışı - Ezel Bebek",
  description: "İnternet bağlantınız yok",
};

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <WifiOff className="w-10 h-10 text-blue-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Çevrimdışı Mod
        </h1>
        
        <p className="text-gray-600 mb-6">
          İnternet bağlantınızı kontrol edin. Bağlantı sağlandığında otomatik olarak sayfa yenilenecektir.
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-medium hover:bg-blue-700 transition-colors active:scale-95 transform"
        >
          Yeniden Dene
        </button>
      </div>
      
      <p className="mt-6 text-sm text-gray-500">
        Ezel Bebek - Bebek Takip Uygulaması
      </p>
    </div>
  );
}
