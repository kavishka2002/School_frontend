import { Link, Route, Routes, useLocation } from "react-router-dom";
import { FaBoxArchive } from "react-icons/fa6";
import { GiShoppingBag } from "react-icons/gi";
import { IoPeople, IoSettings } from "react-icons/io5";
import ProductsAdminPage from "./admin/productsAdminPage";
import AddProductPage from "./admin/addProductAdminPage";
import UpdateProductPage from "./admin/updateProduct";
import OrderPageAdmin from "./admin/orderPageAdmin";
import Dashboard from "./admin/dashboard";
import SettingsPage from "./admin/setting.jsx";
import Filter from "./admin/filter.jsx";

export default function AdminPage() {
  const location = useLocation();

  const menuItems = [
    { path: "/admin/dashboard", icon: <FaBoxArchive className="text-lg" />, label: "Dashboard" },
    { path: "/admin/products", icon: <FaBoxArchive className="text-lg" />, label: "Students" },
    { path: "/admin/orders", icon: <GiShoppingBag className="text-lg" />, label: "Classes" },
    { path: "/admin/filter", icon: <IoPeople className="text-lg" />, label: "Users" },
    { path: "/admin/setting", icon: <IoSettings className="text-lg" />, label: "Settings" },
  ];

  return (
    <div className="w-full h-screen flex bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Sidebar */}
      <div className="w-[80px] md:w-[260px] h-full flex flex-col bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 text-white shadow-2xl rounded-r-3xl transition-all duration-300">
        {/* School Header */}
        <div className="w-full py-6 border-b border-blue-600 flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 grid place-items-center text-xl font-bold shadow-lg">
            WMV
          </div>
          <h1 className="hidden md:block text-lg font-semibold tracking-wide text-center">
            MR/ Wilpita M.V
          </h1>
          <span className="hidden md:block text-xs text-blue-300">Admin Panel</span>
        </div>

        {/* Navigation */}
        <div className="flex flex-col mt-6 gap-2 px-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center h-[50px] px-3 md:px-5 gap-3 rounded-xl transition-all duration-200 font-medium
                  ${isActive
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg scale-[1.02]"
                    : "text-blue-100 hover:bg-gradient-to-r hover:from-blue-700 hover:to-blue-500 hover:scale-[1.02]"}`
                }
              >
                {item.icon}
                <span className="hidden md:block">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-auto py-5 text-center text-xs text-blue-300 border-t border-blue-600 hidden md:block">
          © {new Date().getFullYear()} MR/ Wilpita M.V
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 h-full bg-white rounded-tl-3xl shadow-inner p-8 overflow-y-auto">
        <Routes>
          <Route
            path="/"
            element={
              <div className="w-full h-full flex flex-col justify-center items-center text-center">
                <h1 className="text-4xl font-extrabold text-blue-800 mb-4 drop-shadow-md">
                  Welcome to School Admin Dashboard
                </h1>
                <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
                  Manage students, teachers, classes, and school activities easily. 
                  Use the sidebar to navigate through different sections.
                </p>
              </div>
            }
          />
          <Route path="filter" element={<Filter />} />
          <Route path="setting" element={<SettingsPage />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ProductsAdminPage />} />
          <Route path="newProduct" element={<AddProductPage />} />
          <Route path="orders" element={<OrderPageAdmin />} />
          <Route path="updateProduct" element={<UpdateProductPage />} />
        </Routes>
      </div>
    </div>
  );
}
