// src/pages/role/user/gallery/GalleryViewer.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import ModalGrowing from '../../../../components/modal/ModalGrowing';

interface GalleryItem {
  id: number;
  qrcode: string;
  file_name: string;
  event_type: string;
  event_code: string;
  station_code: string;
  camera_mode: string;
  file_size: string;
  username: string;
  created_at: string;
  updated_at: string;
  status: string;
}

interface MediaItem {
  type: 'image' | 'video';
  mediaUrl: string;
  qrcodeUrl: string | null;
  id: number;
  updated_at: string;
}

const ITEMS_PER_PAGE = 5;

const GalleryViewer: React.FC = () => {
  const { event_code } = useParams<{ event_code: string }>();
  const [galleryData, setGalleryData] = useState<GalleryItem[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Fetch gallery data every 10 seconds
  useEffect(() => {
    if (!event_code) {
      setError('Event code is required');
      setLoading(false);
      return;
    }

    let intervalId: ReturnType<typeof setInterval>;

    const fetchGallery = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`${backendUrl}/api/role/user/read-data/read-gallery-by-event/${event_code}`);
        if (res.data.status === 'success') {
          setGalleryData(res.data.data);
        } else {
          setError('Failed to load gallery data');
        }
      } catch (e) {
        setError('Error fetching gallery data');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();

    intervalId = setInterval(fetchGallery, 10000);

    return () => clearInterval(intervalId);
  }, [backendUrl, event_code]);

  // Process raw gallery data into media items with qrcode URLs, separated by images and videos
  useEffect(() => {
    if (galleryData.length === 0) {
      setMediaItems([]);
      setSelectedMedia(null);
      setCurrentPage(1);
      return;
    }

    const grouped: Record<string, { qrcodeUrl: string | null; images: GalleryItem[]; videos: GalleryItem[] }> = {};

    galleryData.forEach(item => {
      if (!grouped[item.qrcode]) {
        grouped[item.qrcode] = { qrcodeUrl: null, images: [], videos: [] };
      }
      const fileLower = item.file_name.toLowerCase();
      if (fileLower === 'qrcode.jpg' || fileLower.startsWith('qrcode_')) {
        grouped[item.qrcode].qrcodeUrl = `${backendUrl}/storage/gallery/${item.event_code}/${item.qrcode}/${item.file_name}`;
      } else if (fileLower.endsWith('.mp4')) {
        grouped[item.qrcode].videos.push(item);
      } else {
        grouped[item.qrcode].images.push(item);
      }
    });

    const items: MediaItem[] = [];
    Object.values(grouped).forEach(group => {
      group.images.forEach(img => {
        items.push({
          type: 'image',
          mediaUrl: `${backendUrl}/storage/gallery/${img.event_code}/${img.qrcode}/${img.file_name}`,
          qrcodeUrl: group.qrcodeUrl,
          id: img.id,
          updated_at: img.updated_at,
        });
      });
      group.videos.forEach(vid => {
        items.push({
          type: 'video',
          mediaUrl: `${backendUrl}/storage/gallery/${vid.event_code}/${vid.qrcode}/${vid.file_name}`,
          qrcodeUrl: group.qrcodeUrl,
          id: vid.id,
          updated_at: vid.updated_at,
        });
      });
    });

    // Sort media items by updated_at descending (newest first)
    items.sort((a, b) => (new Date(b.updated_at).getTime()) - (new Date(a.updated_at).getTime()));

    setMediaItems(items);

    if (items.length > 0) {
      setSelectedMedia(items[0]);
      setCurrentPage(1);
    } else {
      setSelectedMedia(null);
    }
  }, [galleryData, backendUrl]);

  // Filter media items to only those whose file names start with 'Render'
  const filteredItems = mediaItems.filter(item => {
    const fileName = item.mediaUrl.split('/').pop() || '';
    return fileName.startsWith('Render');
  });

  // Apply pagination on the filtered items
  const paginatedItems = filteredItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Select media handler
  const selectMedia = (item: MediaItem) => setSelectedMedia(item);

  // Pagination handlers
  const prevPage = () => setCurrentPage(page => Math.max(1, page - 1));
  const nextPage = () => setCurrentPage(page => Math.min(Math.ceil(filteredItems.length / ITEMS_PER_PAGE), page + 1));

  // Loading state using ModalGrowing spinner component
  if (loading)
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
        <ModalGrowing />
      </div>
  );

  if (error) return <div className="text-center text-red-600 p-6">{error}</div>;
  if (filteredItems.length === 0) return <div className="text-center p-6">No gallery items found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>

      {/* Media Display Section */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-full max-w-6xl mb-8">
        <div className="flex-1 max-w-xl text-center">
          {selectedMedia?.type === 'image' && (
            <img
              src={selectedMedia.mediaUrl}
              alt="Selected"
              className="w-full max-h-[60vh] object-contain rounded shadow"
            />
          )}
          {selectedMedia?.type === 'video' && (
            <video
              src={selectedMedia.mediaUrl}
              controls
              autoPlay
              muted
              loop
              className="w-full max-h-[60vh] rounded shadow"
            />
          )}
        </div>
        <div className="flex-1 max-w-xs text-center">
          <p className="font-bold mb-2">EXTREAM AI PHOTO</p>
          {selectedMedia?.qrcodeUrl ? (
            <img
              src={selectedMedia.qrcodeUrl}
              alt="QR Code"
              className="max-h-40 mx-auto object-contain"
            />
          ) : (
            <p className="text-gray-500">No QR Code available</p>
          )}
        </div>
      </div>

      {/* Thumbnails Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 max-w-6xl w-full">
        {paginatedItems.map(item => (
          <div
            key={item.id}
            onClick={() => selectMedia(item)}
            className="relative cursor-pointer rounded overflow-hidden bg-gray-200 hover:scale-105 transition-transform duration-200"
            style={{ paddingTop: '66.66%' }} // 3:2 aspect ratio
          >
            {item.type === 'image' ? (
              <img
                src={item.mediaUrl}
                alt="thumbnail"
                className="absolute top-1/2 left-1/2 w-full h-full object-contain transform -translate-x-1/2 -translate-y-1/2"
                loading="lazy"
              />
            ) : (
              <video
                src={item.mediaUrl}
                className="absolute top-1/2 left-1/2 w-full h-full object-contain transform -translate-x-1/2 -translate-y-1/2"
                muted
                autoPlay
                loop
              />
            )}
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="px-5 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
        >
          Previous
        </button>
        <button
          onClick={nextPage}
          disabled={currentPage >= Math.ceil(filteredItems.length / ITEMS_PER_PAGE)}
          className="px-5 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default GalleryViewer;
