// src/pages/home/Menu.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const DEFAULT_EVENT_CODE = 'EVENT_DEV';
const DEFAULT_QRCODE = 'A_0001';

const userRoutes = [
  {
    path: `/role/user/gallery/GalleryOnePage/${DEFAULT_EVENT_CODE}/${DEFAULT_QRCODE}`,
    label: 'Gallery One Page',
    description: 'GalleryOnePage with default event & QR code',
  },
  {
    path: `/role/user/gallery/GalleryViewer/${DEFAULT_EVENT_CODE}`,
    label: 'Gallery Viewer',
    description: 'View gallery by default event code',
  },
  {
    path: '/role/user/gallery/GenerateQRCode',
    label: 'Generate QR Code',
    description: 'Create new QR code',
  },
  {
    path: '/role/user/persons/FormPerson',
    label: 'Form Person',
    description: 'Person form page',
  },
  {
    path: '/role/user/demo/VR360Viewer',
    label: 'VR 360 Viewer',
    description: '360 degree image viewer demo',
  },
];

const Menu: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-purple-700 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-10 text-white text-center">User Routes Menu</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">
        {userRoutes.map(({ path, label, description }) => (
          <Link
            key={path}
            to={path}
            className="bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-2 text-gray-800">{label}</h2>
            <p className="text-gray-600 flex-grow">{description}</p>
            <span className="mt-4 text-blue-600 font-medium underline">Go to page</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Menu;
