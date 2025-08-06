// src/App.tsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ModalLoading from './components/modal/ModalLoading';

// public
const Home = lazy(() => import('./pages/home/Home'));
const Example = lazy(() => import('./pages/home/Example'));
const Menu = lazy(() => import('./pages/home/Menu'));
const Test = lazy(() => import('./pages/home/Test'));
// user
const User_gallery_OnePage = lazy(() => import('./pages/role/user/gallery/GalleryOnePage'));
const User_gallery_Viewer = lazy(() => import('./pages/role/user/gallery/GalleryViewer'));
const User_gallery_GenerateQRCode = lazy(() => import('./pages/role/user/gallery/GenerateQRCode'));
const User_person_FormPerson = lazy(() => import('./pages/role/user/persons/FormPerson'));
const User_demo_VR360Viewer = lazy(() => import('./pages/role/user/demo/VR360Viewer'));
// admin
const Admin_Login = lazy(() => import('./pages/role/admin/Login'));
const Admin_Register = lazy(() => import('./pages/role/admin/Register'));
const Admin_Dashboard = lazy(() => import('./pages/role/admin/Dashboard'));
const Admin_Profile = lazy(() => import('./pages/role/admin/Profile'));
const Admin_Setting = lazy(() => import('./pages/role/admin/Setting'));
// report
const Admin_Report_Product = lazy(() => import('./pages/role/admin/reports/ReportProduct'));
const Admin_Report_Person = lazy(() => import('./pages/role/admin/reports/ReportPerson'));
const Admin_Report_Analytics = lazy(() => import('./pages/role/admin/reports/ReportAnalytics'));
// data
const Admin_Data_Person_List = lazy(() => import('./pages/role/admin/data/person/List'));
// module
// vista
const Module_comfyui_vista_text_to_image_Page1 = lazy(() => import('./pages/module/comfyui/vista/text-to-image/Page1'));
const Module_comfyui_vista_image_to_image_Page1 = lazy(() => import('./pages/module/comfyui/vista/image-to-image/Page1'));
const Module_comfyui_vista_image_to_image_openpose_Page1 = lazy(() => import('./pages/module/comfyui/vista/image-to-image-openpose/Page1'));
// onex
const Module_comfyui_onex_anime_Page1 = lazy(() => import('./pages/module/comfyui/onex/anime/Page1'));
const Module_comfyui_onex_cartoon_Page1 = lazy(() => import('./pages/module/comfyui/onex/cartoon/Page1'));
const Module_comfyui_onex_disney_Page1 = lazy(() => import('./pages/module/comfyui/onex/disney/Page1'));
const Module_comfyui_onex_ghibli_Page1 = lazy(() => import('./pages/module/comfyui/onex/ghibli/Page1'));
const Module_comfyui_onex_painting_Page1 = lazy(() => import('./pages/module/comfyui/onex/painting/Page1'));
const Module_comfyui_onex_pixel_Page1 = lazy(() => import('./pages/module/comfyui/onex/pixel/Page1'));

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
        <Suspense fallback={<ModalLoading />}>
          <Routes>
            {/* public */}
            <Route path="/" element={<Home />} />
            <Route path="/home/Example" element={<Example />} />
            <Route path="/home/Menu" element={<Menu />} />
            <Route path="/home/Test" element={<Test />} />
            {/* user */}
            <Route path="/role/user/gallery/GalleryOnePage/:event_code/:qrcode" element={<User_gallery_OnePage />} />
            <Route path="/role/user/gallery/GalleryViewer/:event_code" element={<User_gallery_Viewer />} />
            <Route path="/role/user/gallery/GenerateQRCode" element={<User_gallery_GenerateQRCode />} />
            <Route path="/role/user/persons/FormPerson" element={<User_person_FormPerson />} />
            <Route path="/role/user/demo/VR360Viewer" element={<User_demo_VR360Viewer />} />
            {/* admin */}
            <Route path="/role/admin/Login" element={<Admin_Login />} />
            <Route path="/role/admin/Register" element={<Admin_Register />} />
            <Route path="/role/admin/Dashboard" element={<Admin_Dashboard />} />
            <Route path="/role/admin/Profile" element={<Admin_Profile />} />
            <Route path="/role/admin/Setting" element={<Admin_Setting />} />
            {/* data */}
            <Route path="/role/admin/data/person/List" element={<Admin_Data_Person_List />} />
            {/* report */}
            <Route path="/role/admin/reports/ReportProduct" element={<Admin_Report_Product />} />
            <Route path="/role/admin/reports/ReportPerson" element={<Admin_Report_Person />} />
            <Route path="/role/admin/reports/ReportAnalytics" element={<Admin_Report_Analytics />} />
            {/* module */}
            {/* vista */}
            <Route path="/module/comfyui/vista/text-to-image/Page1" element={<Module_comfyui_vista_text_to_image_Page1 />} />
            <Route path="/module/comfyui/vista/image-to-image/Page1" element={<Module_comfyui_vista_image_to_image_Page1 />} />
            <Route path="/module/comfyui/vista/image-to-image-openpose/Page1" element={<Module_comfyui_vista_image_to_image_openpose_Page1 />} />
            {/* onex */}
            <Route path="/module/comfyui/onex/anime/Page1" element={<Module_comfyui_onex_anime_Page1 />} />
            <Route path="/module/comfyui/onex/cartoon/Page1" element={<Module_comfyui_onex_cartoon_Page1 />} />
            <Route path="/module/comfyui/onex/disney/Page1" element={<Module_comfyui_onex_disney_Page1 />} />
            <Route path="/module/comfyui/onex/ghibli/Page1" element={<Module_comfyui_onex_ghibli_Page1 />} />
            <Route path="/module/comfyui/onex/painting/Page1" element={<Module_comfyui_onex_painting_Page1 />} />
            <Route path="/module/comfyui/onex/pixel/Page1" element={<Module_comfyui_onex_pixel_Page1 />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;
