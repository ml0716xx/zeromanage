
import React, { useState, useMemo } from 'react';
import { ArrowLeft, Check, Info, ListFilter, Activity, ChevronDown } from 'lucide-react';
import { ThirdParty, DeviceType, DataPermissionVersion } from '../types';
import { MOCK_METRICS } from '../constants';

interface MetricMaintenanceProps {
  thirdParty: ThirdParty;
  onBack: () => void;
}

type SubTabType = '测点' | '指标';

const FREQUENCY_OPTIONS = [
  '5min', '15min', '30min', '1h', '1day', '月', '年', '累计'
];

// 定义不同版本的预设 ID
const VERSION_PRESETS = {
  [DataPermissionVersion.BASIC]: [
    'pv_m1', 'pv_i1', 
    'ess_m1', 'ess_p', 
    'ev_i2', 
    'met_m1', 
    'site_i1'
  ],
  [DataPermissionVersion.ADVANCED]: [
    'pv_m1', 'pv_m2', 'pv_m3', 'pv_i1', 'pv_i2',
    'ess_m1', 'ess_m2', 'ess_m3', 'ess_i1', 'ess_i2',
    'ev_m1', 'ev_m2', 'ev_i1', 'ev_i2',
    'met_m1', 'met_m2', 'met_i1',
    'irr_m1', 'irr_m2',
    'gw_m2',
    'tra_m1',
    'site_i1', 'site_i2', 'site_i3'
  ],
  [DataPermissionVersion.CUSTOM]: null,
};

const MetricMaintenance: React.FC<MetricMaintenanceProps> = ({ thirdParty, onBack }) => {
  const [selectedDeviceTypes, setSelectedDeviceTypes] = useState<DeviceType[]>([DeviceType.PV, DeviceType.STORAGE, DeviceType.SITE_LEVEL]);
  const [activeDeviceTab, setActiveDeviceTab] = useState(DeviceType.PV);
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>('测点');
  const [permissionVersion, setPermissionVersion] = useState(DataPermissionVersion.BASIC);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(VERSION_PRESETS[DataPermissionVersion.BASIC]);
  
  // 记录每个指标选择的频率，Key 为 metricId
  const [metricFrequencies, setMetricFrequencies] = useState<Record<string, string[]>>({});

  const handleVersionChange = (version: DataPermissionVersion) => {
    setPermissionVersion(version);
    const preset = VERSION_PRESETS[version];
    if (preset) {
      setSelectedMetrics(preset);
      // 预设版本时，指标默认勾选常用频率
      const newFreqs: Record<string, string[]> = {};
      preset.forEach(id => {
        const metric = MOCK_METRICS.find(m => m.id === id);
        if (metric?.type === '指标') {
          newFreqs[id] = ['1day', '累计'];
        }
      });
      setMetricFrequencies(newFreqs);
    }
  };

  const toggleDeviceType = (type: DeviceType) => {
    setSelectedDeviceTypes(prev => {
      const isSelected = prev.includes(type);
      let next = isSelected ? prev.filter(t => t !== type) : [...prev, type];
      if (isSelected && activeDeviceTab === type && next.length > 0) {
        setActiveDeviceTab(next[0]);
      } else if (!isSelected && next.length === 1) {
        setActiveDeviceTab(type);
      }
      return next;
    });
  };

  const toggleMetric = (id: string) => {
    setSelectedMetrics(prev => {
      const isSelected = prev.includes(id);
      const next = isSelected ? prev.filter(m => m !== id) : [...prev, id];
      
      if (!isSelected) {
        // 勾选指标时默认给一个频率
        const metric = MOCK_METRICS.find(m => m.id === id);
        if (metric?.type === '指标' && !metricFrequencies[id]) {
          setMetricFrequencies(f => ({ ...f, [id]: ['1day'] }));
        }
      }

      if (permissionVersion !== DataPermissionVersion.CUSTOM) {
        setPermissionVersion(DataPermissionVersion.CUSTOM);
      }
      return next;
    });
  };

  const toggleFrequency = (metricId: string, freq: string) => {
    setMetricFrequencies(prev => {
      const current = prev[metricId] || [];
      const next = current.includes(freq) 
        ? current.filter(f => f !== freq) 
        : [...current, freq];
      
      // 只有在选中的情况下修改频率才会触发自定义版本
      if (selectedMetrics.includes(metricId)) {
        setPermissionVersion(DataPermissionVersion.CUSTOM);
      }
      
      return { ...prev, [metricId]: next };
    });
  };

  const filteredMetrics = useMemo(() => {
    return MOCK_METRICS.filter(m => m.deviceType === activeDeviceTab && m.type === activeSubTab);
  }, [activeDeviceTab, activeSubTab]);

  const selectedInCurrentView = useMemo(() => {
    return filteredMetrics.filter(m => selectedMetrics.includes(m.id)).length;
  }, [filteredMetrics, selectedMetrics]);

  const isAllSelectedInView = filteredMetrics.length > 0 && selectedInCurrentView === filteredMetrics.length;

  const toggleAllInView = () => {
    if (isAllSelectedInView) {
      const idsToRemove = filteredMetrics.map(m => m.id);
      setSelectedMetrics(prev => prev.filter(id => !idsToRemove.includes(id)));
    } else {
      const idsToAdd = filteredMetrics.map(m => m.id);
      setSelectedMetrics(prev => Array.from(new Set([...prev, ...idsToAdd])));
      // 为批量选中的指标初始化频率
      setMetricFrequencies(prev => {
        const next = { ...prev };
        idsToAdd.forEach(id => {
          const metric = MOCK_METRICS.find(m => m.id === id);
          if (metric?.type === '指标' && !next[id]) {
            next[id] = ['1day'];
          }
        });
        return next;
      });
    }
    setPermissionVersion(DataPermissionVersion.CUSTOM);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">第三方开放测点&指标订阅管理</h2>
            <div className="flex items-center gap-4 mt-1 text-sm text-gray-500 font-medium">
              <span>第三方名称：<span className="text-blue-600">{thirdParty.name}</span></span>
              <span>开放周期：<span className="text-gray-900">{thirdParty.validityStart} ~ {thirdParty.validityEnd}</span></span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition-all active:scale-95">
             保存订阅
          </button>
          <button onClick={onBack} className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg font-bold text-gray-700 hover:bg-gray-50 transition-colors">
             取消
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-8">
        {/* Data Scope */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
            数据范围
            <Info className="w-4 h-4 text-gray-400" />
          </label>
          <div className="flex flex-wrap gap-4">
            {Object.values(DeviceType).map(type => (
              <label key={type} className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-all ${
                selectedDeviceTypes.includes(type) ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300'
              }`}>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedDeviceTypes.includes(type)}
                  onChange={() => toggleDeviceType(type)}
                />
                <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${
                  selectedDeviceTypes.includes(type) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'
                }`}>
                  {selectedDeviceTypes.includes(type) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm font-semibold">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Permission Versions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between max-w-2xl">
            <label className="text-sm font-bold text-gray-900">数据权限版本</label>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">选择预设模板将重置下方订阅状态</span>
          </div>
          <div className="flex gap-10">
            {Object.values(DataPermissionVersion).map(version => (
              <label key={version} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    type="radio" 
                    className="sr-only" 
                    name="permissionVersion"
                    checked={permissionVersion === version}
                    onChange={() => handleVersionChange(version)}
                  />
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                    permissionVersion === version ? 'border-blue-600' : 'border-gray-300 group-hover:border-blue-400'
                  }`}>
                    {permissionVersion === version && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />}
                  </div>
                </div>
                <span className={`text-sm transition-colors ${permissionVersion === version ? 'text-blue-700 font-bold' : 'text-gray-500 group-hover:text-gray-700'}`}>
                  {version}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Main Tabbed Container */}
        <div className="space-y-0 pt-4 border-t border-gray-100">
           <div className="flex border-b border-gray-100 overflow-x-auto">
             {selectedDeviceTypes.map(type => {
               const typeCount = MOCK_METRICS.filter(m => m.deviceType === type).length;
               const selectedInType = MOCK_METRICS.filter(m => m.deviceType === type && selectedMetrics.includes(m.id)).length;
               
               return (
                 <button
                  key={type}
                  onClick={() => setActiveDeviceTab(type)}
                  className={`px-6 py-4 text-sm font-bold transition-all relative shrink-0 whitespace-nowrap ${
                    activeDeviceTab === type ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                 >
                   <div className="flex items-center gap-2">
                      {type}
                      <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                        activeDeviceTab === type ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {selectedInType}/{typeCount}
                      </span>
                   </div>
                   {activeDeviceTab === type && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                 </button>
               );
             })}
           </div>

           {selectedDeviceTypes.length > 0 && (
             <div className="pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex bg-gray-100 p-1 rounded-xl">
                    <button
                      onClick={() => setActiveSubTab('测点')}
                      className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                        activeSubTab === '测点' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Activity className="w-4 h-4" />
                      测点数据
                      <span className="text-xs opacity-60">
                        ({MOCK_METRICS.filter(m => m.deviceType === activeDeviceTab && m.type === '测点').length})
                      </span>
                    </button>
                    <button
                      onClick={() => setActiveSubTab('指标')}
                      className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                        activeSubTab === '指标' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <ListFilter className="w-4 h-4" />
                      计算指标
                      <span className="text-xs opacity-60">
                        ({MOCK_METRICS.filter(m => m.deviceType === activeDeviceTab && m.type === '指标').length})
                      </span>
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-xl shadow-gray-200/50">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-gray-50/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-100">
                        <tr>
                          <th className="px-6 py-4 w-16">
                            <input 
                                type="checkbox" 
                                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                                checked={isAllSelectedInView}
                                onChange={toggleAllInView}
                            />
                          </th>
                          <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest min-w-[150px]">{activeSubTab === '测点' ? '测点名称' : '指标名称'}</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{activeSubTab === '测点' ? '通讯参数' : '计算标识'}</th>
                          {activeSubTab === '指标' && (
                            <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest min-w-[300px]">统计频率 (可多选)</th>
                          )}
                          <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">业务描述</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 bg-white">
                        {filteredMetrics.map(m => (
                          <tr 
                            key={m.id} 
                            onClick={() => toggleMetric(m.id)}
                            className={`hover:bg-blue-50/20 group transition-all cursor-pointer ${selectedMetrics.includes(m.id) ? 'bg-blue-50/10' : ''}`}
                          >
                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
                                checked={selectedMetrics.includes(m.id)}
                                onChange={() => toggleMetric(m.id)}
                              />
                            </td>
                            <td className="px-6 py-5">
                              <span className={`font-bold transition-colors ${selectedMetrics.includes(m.id) ? 'text-blue-700' : 'text-gray-900'}`}>
                                {m.name}
                              </span>
                            </td>
                            <td className="px-6 py-5">
                               <span className="font-mono text-xs bg-gray-50 text-gray-500 px-2 py-1 rounded border border-gray-100">
                                 {m.param}
                               </span>
                            </td>
                            {activeSubTab === '指标' && (
                              <td className="px-6 py-5" onClick={(e) => e.stopPropagation()}>
                                <div className="flex flex-wrap gap-1.5 max-w-sm">
                                  {FREQUENCY_OPTIONS.map(freq => {
                                    const isFreqSelected = (metricFrequencies[m.id] || []).includes(freq);
                                    return (
                                      <button
                                        key={freq}
                                        disabled={!selectedMetrics.includes(m.id)}
                                        onClick={() => toggleFrequency(m.id, freq)}
                                        className={`px-2 py-0.5 text-[10px] font-bold rounded transition-all border ${
                                          !selectedMetrics.includes(m.id) 
                                            ? 'opacity-30 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400' 
                                            : isFreqSelected 
                                              ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                                              : 'bg-white border-gray-200 text-gray-400 hover:border-blue-300 hover:text-blue-500'
                                        }`}
                                      >
                                        {freq}
                                      </button>
                                    );
                                  })}
                                </div>
                              </td>
                            )}
                            <td className="px-6 py-5 text-sm text-gray-400 italic">
                                {m.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default MetricMaintenance;
