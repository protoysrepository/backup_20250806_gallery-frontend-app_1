// src/pages/role/user/gallery/GalleryOnePage.tsx
// =======================
// ✅ Import dependencies
// =======================
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

// ✅ Static assets
import logoProtoys1 from '../../../../assets/images/role/user/onepage/logo_protoys1.png';
import btnDownload from '../../../../assets/images/role/user/onepage/btn_download.png';

// ✅ Advertisement images
import adv1 from '../../../../assets/advertisement/images/adv_1.png';
import adv2 from '../../../../assets/advertisement/images/adv_2.png';
import adv3 from '../../../../assets/advertisement/images/adv_3.png';

// ✅ Components
import ModalConfirmation from '../../../../components/modal/ModalConfirmation';
import ModalLoading from '../../../../components/modal/ModalLoading';

// ✅ Google Analytics
import { initGA, sendPageView, sendEvent } from '../../../../analytics/ga';

// =======================
// ✅ Type Definitions
// =======================
interface GalleryItem {
  id: number;
  qrcode: string;
  file_name: string;
  event_code: string;
  event_type: string;
  station_code: string;
  camera_mode: string;
  file_size: string;
  username: string;
  created_at: string;
  updated_at: string;
  status: string;
}

// =======================
// ✅ Component
// =======================
const GalleryOnePage: React.FC = () => {
  const [galleryData, setGalleryData] = useState<GalleryItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);

  const { event_code, qrcode } = useParams<{ event_code?: string; qrcode?: string }>();

  const showAdvertisement = import.meta.env.VITE_ADVERTISEMENT_MODE === "ON";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const shareUrl = `${import.meta.env.VITE_FRONTEND_URL}/role/user/gallery/GalleryOnePage/${event_code}/${qrcode}`;

  useEffect(() => {
    if (event_code && qrcode) {
      initGA();
      sendPageView(`/role/user/gallery/GalleryOnePage/${event_code}/${qrcode}`);

      const fetchData = async () => {
        try {
          const url = `${backendUrl}/api/role/user/read-data/read-gallery-by-event-and-qrcode/${event_code}/${qrcode}`;
          const response = await axios.get(url);
          const sortedData = response.data.data.sort((a: GalleryItem, b: GalleryItem) => b.id - a.id);
          setGalleryData(sortedData);
        } catch (error) {
          console.error('Error fetching gallery:', error);
        }
      };

      fetchData();
    }
  }, [event_code, qrcode]);

  const handleDownloadClick = () => setShowModal(true);

  const handleDownloadConfirm = async () => {
    try {
      if (event_code && qrcode) {
        setShowSpinner(true);

        sendEvent("download_gallery", {
          event_category: "Gallery",
          event_label: `event_code: ${event_code}, qrcode: ${qrcode}`
        });

        const url = `${backendUrl}/api/role/user/download/download-by-qrcode/${event_code}/${qrcode}`;
        const result = await axios.get(url, { responseType: 'blob' });

        const blobUrl = window.URL.createObjectURL(new Blob([result.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', `gallery_${event_code}_${qrcode}.zip`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error('Download error:', error);
    } finally {
      setShowSpinner(false);
      setShowModal(false);
    }
  };

  const videos = galleryData.filter(item => item.file_name.endsWith('.mp4'));
  const qrcodeImages = galleryData.filter(item => item.file_name === 'qrcode.jpg');
  const otherImages = galleryData.filter(item => !item.file_name.endsWith('.mp4') && item.file_name !== 'qrcode.jpg');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4 py-10">
      
      {/* 🖼️ Logo */}
      <img src={logoProtoys1} alt="Protoys Logo" className="w-40 mb-6" />

      {/* 📢 Advertisement Section - Shown first below logo */}
      {showAdvertisement && (
        <div className="flex flex-col items-center space-y-4 w-full max-w-xs mb-6">
          <img src={adv1} alt="Advertisement 1" className="w-full h-auto rounded-lg shadow-md object-cover" />
          <img src={adv2} alt="Advertisement 2" className="w-full h-auto rounded-lg shadow-md object-cover" />
          <img src={adv3} alt="Advertisement 3" className="w-full h-auto rounded-lg shadow-md object-cover" />
        </div>
      )}

      {/* 📸 Gallery Section */}
      <div className="flex flex-col items-center space-y-4 w-full max-w-xs">
        {otherImages.map(item => (
          <img
            key={item.id}
            src={`${backendUrl}/storage/gallery/${item.event_code}/${item.qrcode}/${item.file_name}`}
            alt="Gallery"
            className="w-full h-auto rounded-lg shadow-md object-cover"
          />
        ))}

        {qrcodeImages.map(item => (
          <img
            key={item.id}
            src={`${backendUrl}/storage/gallery/${item.event_code}/${item.qrcode}/${item.file_name}`}
            alt="QR Code"
            className="w-full h-auto rounded-lg shadow-md object-cover"
          />
        ))}

        {videos.map(item => (
          <video key={item.id} className="w-full h-auto rounded-lg shadow-lg" controls autoPlay muted>
            <source src={`${backendUrl}/storage/gallery/${item.event_code}/${item.qrcode}/${item.file_name}`} type="video/mp4" />
          </video>
        ))}

        {/* ⬇️ Download Button */}
        <button onClick={handleDownloadClick} className="hover:opacity-80">
          <img src={btnDownload} alt="Download" className="w-16" />
        </button>

        {/* 🔗 Share Buttons */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <a
            href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareUrl)}`}
            onClick={() => sendEvent("share_line")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-white bg-green-500 py-2 rounded-md font-semibold hover:opacity-90"
          >
            Share LINE
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            onClick={() => sendEvent("share_facebook")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-white bg-blue-600 py-2 rounded-md font-semibold hover:opacity-90"
          >
            Facebook
          </a>

          <button
            onClick={() => {
              sendEvent("share_instagram");
              alert("Instagram ไม่รองรับการแชร์ลิงก์โดยตรง ต้องแชร์ผ่านแอปเอง");
            }}
            className="text-center text-white bg-pink-500 py-2 rounded-md font-semibold hover:opacity-90"
          >
            Instagram
          </button>

          <button
            onClick={() => {
              sendEvent("share_tiktok");
              alert("TikTok ไม่รองรับการแชร์ลิงก์โดยตรงบนเว็บ");
            }}
            className="text-center text-white bg-black py-2 rounded-md font-semibold hover:opacity-90"
          >
            TikTok
          </button>
        </div>
      </div>

      {/* 🧩 Modals */}
      <ModalConfirmation
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleDownloadConfirm}
      />
      {showSpinner && <ModalLoading />}

      {/* 🔚 Footer */}
      <footer className="text-center text-xs text-gray-600 mt-10">
        <strong>WOW photo created by PRO-toys</strong>
        <div>www.protoys.online | LINE : @protoys | +66616169959</div>
      </footer>
    </div>
  );
};

export default GalleryOnePage;
