
import React from 'react';
import { 
  LayoutGrid, 
  Building2, 
  Settings2, 
  ExternalLink, 
  ChevronRight,
  Menu,
  Box,
  Monitor
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'enterprise', name: '企业管理', icon: Building2 },
    { id: 'site', name: '站点管理', icon: LayoutGrid },
    { id: 'device', name: '拓扑管理', icon: Box },
    { id: 'external', name: '外部数据权限', icon: ExternalLink },
  ];

  const activeItem = menuItems.find(item => item.id === activeTab);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#001529] text-white flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-gray-700/50">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Monitor className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">智能微网</span>
        </div>
        
        <nav className="flex-1 mt-4 px-2 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                activeTab === item.id ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-700/50 text-xs text-gray-500 text-center">
          © 2025 Power Station Monitoring Admin
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Building2 className="w-4 h-4" />
              <span>智能微网</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-900 font-medium">{activeItem?.name || '外部数据权限'}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-1 rounded-full transition-colors">
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">
                薛
              </div>
              <span className="text-sm font-medium text-gray-700">薛易立</span>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
