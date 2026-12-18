
import React, { useState, useMemo } from 'react';
import { X, Search, ChevronRight, Check, Minus } from 'lucide-react';
import { REGIONS } from '../constants';

interface BatchSiteSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (selectedIds: string[]) => void;
}

// Helper to render checkbox state
const CheckboxIcon = ({ state }: { state: 'all' | 'partial' | 'none' }) => {
  if (state === 'all') {
    return (
      <div className="w-5 h-5 rounded border bg-blue-600 border-blue-600 flex items-center justify-center transition-colors">
        <Check className="w-3.5 h-3.5 text-white" />
      </div>
    );
  }
  if (state === 'partial') {
    return (
      <div className="w-5 h-5 rounded border bg-blue-600 border-blue-600 flex items-center justify-center transition-colors">
        <Minus className="w-3.5 h-3.5 text-white" />
      </div>
    );
  }
  return (
    <div className="w-5 h-5 rounded border bg-white border-gray-300 flex items-center justify-center transition-colors group-hover:border-blue-400" />
  );
};

const BatchSiteSelector: React.FC<BatchSiteSelectorProps> = ({ isOpen, onClose, onConfirm }) => {
  const [selectedProvinceId, setSelectedProvinceId] = useState(REGIONS[0].id);
  const [selectedCityId, setSelectedCityId] = useState(REGIONS[0].cities[0].id);
  const [selectedSiteIds, setSelectedSiteIds] = useState<Set<string>>(new Set());
  const [siteSearch, setSiteSearch] = useState('');

  const activeProvince = useMemo(() => 
    REGIONS.find(p => p.id === selectedProvinceId) || REGIONS[0], 
  [selectedProvinceId]);

  const activeCity = useMemo(() => 
    activeProvince.cities.find(c => c.id === selectedCityId) || activeProvince.cities[0],
  [activeProvince, selectedCityId]);

  // Derived state for Province UI
  const getProvinceState = (province: typeof REGIONS[0]) => {
    const allSites = province.cities.flatMap(c => c.sites);
    const selectedInProvince = allSites.filter(s => selectedSiteIds.has(s));
    if (selectedInProvince.length === 0) return 'none';
    if (selectedInProvince.length === allSites.length) return 'all';
    return 'partial';
  };

  // Derived state for City UI
  const getCityState = (city: typeof REGIONS[0]['cities'][0]) => {
    const selectedInCity = city.sites.filter(s => selectedSiteIds.has(s));
    if (selectedInCity.length === 0) return 'none';
    if (selectedInCity.length === city.sites.length) return 'all';
    return 'partial';
  };

  const toggleProvince = (e: React.MouseEvent, province: typeof REGIONS[0]) => {
    e.stopPropagation();
    const currentState = getProvinceState(province);
    const newSelected = new Set(selectedSiteIds);
    const allSites = province.cities.flatMap(c => c.sites);
    
    if (currentState === 'all') {
      allSites.forEach(s => newSelected.delete(s));
    } else {
      allSites.forEach(s => newSelected.add(s));
    }
    setSelectedSiteIds(newSelected);
  };

  const toggleCity = (e: React.MouseEvent, city: typeof REGIONS[0]['cities'][0]) => {
    e.stopPropagation();
    const currentState = getCityState(city);
    const newSelected = new Set(selectedSiteIds);
    
    if (currentState === 'all') {
      city.sites.forEach(s => newSelected.delete(s));
    } else {
      city.sites.forEach(s => newSelected.add(s));
    }
    setSelectedSiteIds(newSelected);
  };

  const toggleSite = (siteId: string) => {
    const newSelected = new Set(selectedSiteIds);
    if (newSelected.has(siteId)) {
      newSelected.delete(siteId);
    } else {
      newSelected.add(siteId);
    }
    setSelectedSiteIds(newSelected);
  };

  const toggleAllInView = () => {
    const newSelected = new Set(selectedSiteIds);
    const allInView = activeCity.sites;
    const allSelected = allInView.every(s => selectedSiteIds.has(s));
    
    if (allSelected) {
      allInView.forEach(s => newSelected.delete(s));
    } else {
      allInView.forEach(s => newSelected.add(s));
    }
    setSelectedSiteIds(newSelected);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-6xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h3 className="text-xl font-bold text-gray-900">批量管理站点</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 bg-blue-50/50 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm">
               <span className="text-gray-600 font-bold uppercase tracking-wider text-[10px]">已选择</span>
               <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-sm shadow-blue-500/20">
                 {selectedSiteIds.size} 个站点
               </span>
            </div>
            {selectedSiteIds.size > 0 && (
              <button 
                onClick={() => setSelectedSiteIds(new Set())}
                className="text-xs text-red-600 font-bold hover:underline"
              >
                清空全部
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden min-h-0 border-b border-gray-100">
          {/* Provinces (Left) */}
          <div className="w-64 border-r border-gray-100 overflow-y-auto bg-gray-50/20">
            <div className="p-4 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-10">
              <span className="text-xs font-bold text-gray-400 uppercase">省份/直辖市</span>
            </div>
            {REGIONS.map(p => (
              <div 
                key={p.id}
                onClick={() => {
                  setSelectedProvinceId(p.id);
                  setSelectedCityId(p.cities[0].id);
                }}
                className={`group w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-all cursor-pointer border-l-4 ${
                  selectedProvinceId === p.id 
                    ? 'bg-blue-50/50 text-blue-700 border-blue-600' 
                    : 'text-gray-600 hover:bg-white border-transparent'
                }`}
              >
                <div onClick={(e) => toggleProvince(e, p)}>
                  <CheckboxIcon state={getProvinceState(p)} />
                </div>
                <span className="flex-1 truncate">{p.name}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${selectedProvinceId === p.id ? 'translate-x-1 opacity-100' : 'opacity-0'}`} />
              </div>
            ))}
          </div>

          {/* Cities (Middle) */}
          <div className="w-80 border-r border-gray-100 overflow-y-auto bg-gray-50/40">
             <div className="p-4 border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-10">
                <span className="text-xs font-bold text-gray-400 uppercase">城市选择</span>
             </div>
             <div className="p-2 grid grid-cols-1 gap-1">
                {activeProvince.cities.map(c => (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCityId(c.id)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      selectedCityId === c.id 
                        ? 'bg-white shadow-md ring-1 ring-blue-500/10 text-blue-700' 
                        : 'text-gray-600 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div onClick={(e) => toggleCity(e, c)}>
                      <CheckboxIcon state={getCityState(c)} />
                    </div>
                    <span className="flex-1">{c.name}</span>
                    <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-2 py-0.5 rounded-full">
                      {c.sites.filter(s => selectedSiteIds.has(s)).length}/{c.sites.length}
                    </span>
                  </div>
                ))}
             </div>
          </div>

          {/* Sites (Right) */}
          <div className="flex-1 flex flex-col min-w-0 bg-white">
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
               <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder={`搜索 ${activeCity.name} 下的站点`} 
                    className="w-full pl-10 pr-4 h-10 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-sm"
                    value={siteSearch}
                    onChange={e => setSiteSearch(e.target.value)}
                  />
               </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left">
                <thead className="text-[10px] font-bold text-gray-400 uppercase tracking-widest sticky top-0 bg-white/95 backdrop-blur-md z-10 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-3 w-16">
                      <div className="cursor-pointer" onClick={toggleAllInView}>
                        <CheckboxIcon state={getCityState(activeCity)} />
                      </div>
                    </th>
                    <th className="px-6 py-3">站点名称 (ID)</th>
                    <th className="px-6 py-3">操作状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {activeCity.sites.map(siteId => (
                     <tr 
                       key={siteId} 
                       onClick={() => toggleSite(siteId)}
                       className={`hover:bg-blue-50/30 transition-colors cursor-pointer group ${
                         selectedSiteIds.has(siteId) ? 'bg-blue-50/20' : ''
                       }`}
                     >
                       <td className="px-6 py-4">
                         <CheckboxIcon state={selectedSiteIds.has(siteId) ? 'all' : 'none'} />
                       </td>
                       <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className={`text-sm font-bold ${selectedSiteIds.has(siteId) ? 'text-blue-700' : 'text-gray-900'}`}>
                              站点示例 - {siteId}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase">{siteId}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4">
                          {selectedSiteIds.has(siteId) ? (
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full uppercase">已选择</span>
                          ) : (
                            <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full uppercase">待选</span>
                          )}
                       </td>
                     </tr>
                   ))}
                </tbody>
              </table>
              {activeCity.sites.length === 0 && (
                <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
                   <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                      <Search className="w-8 h-8" />
                   </div>
                   <p className="text-gray-400 font-medium">该城市暂无相关站点</p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-100 bg-gray-50/50 text-xs flex items-center justify-between text-gray-500 font-medium">
               <span>当前显示 {activeCity.sites.length} 条数据</span>
               <div className="flex gap-2">
                  <span className="text-blue-600">已选中该市 {activeCity.sites.filter(s => selectedSiteIds.has(s)).length} 个站点</span>
               </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 shrink-0">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-bold text-gray-700 shadow-sm transition-all"
          >
            取消
          </button>
          <button 
            onClick={() => onConfirm(Array.from(selectedSiteIds))}
            className="px-10 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold shadow-lg shadow-blue-500/30 active:scale-95 transition-all"
          >
            确认应用 (已选 {selectedSiteIds.size})
          </button>
        </div>
      </div>
    </div>
  );
};

export default BatchSiteSelector;
