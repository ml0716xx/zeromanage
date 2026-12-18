
import React, { useState } from 'react';
import { Search, RotateCcw, ArrowLeft, Layers, Trash2, Power, Settings2 } from 'lucide-react';
import { MOCK_SITES } from '../constants';
import { ThirdParty, Site } from '../types';
import BatchSiteSelector from './BatchSiteSelector';

interface SiteRangeManagementProps {
  thirdParty: ThirdParty;
  onBack: () => void;
}

const SiteRangeManagement: React.FC<SiteRangeManagementProps> = ({ thirdParty, onBack }) => {
  const [isBatchSelectorOpen, setIsBatchSelectorOpen] = useState(false);
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">第三方开放站点范围管理</h2>
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500 font-medium">
             <span>第三方名称：<span className="text-blue-600">{thirdParty.name}</span></span>
             <span>开放周期：<span className="text-gray-900">{thirdParty.validityStart} ~ {thirdParty.validityEnd}</span></span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex gap-2">
            <select className="flex-1 h-10 border border-gray-300 rounded-lg px-2 text-sm">
               <option>省</option>
            </select>
            <select className="flex-1 h-10 border border-gray-300 rounded-lg px-2 text-sm">
               <option>市</option>
            </select>
            <select className="flex-1 h-10 border border-gray-300 rounded-lg px-2 text-sm">
               <option>区</option>
            </select>
          </div>
          <input type="text" placeholder="站点名称" className="h-10 px-3 border border-gray-300 rounded-lg text-sm" />
          <input type="text" placeholder="企业名称" className="h-10 px-3 border border-gray-300 rounded-lg text-sm" />
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors">
               <Search className="w-4 h-4" /> 搜索
            </button>
            <button className="flex-1 flex items-center justify-center gap-1 bg-gray-100 text-gray-700 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors">
               <RotateCcw className="w-4 h-4" /> 重置
            </button>
            <button 
              onClick={() => setIsBatchSelectorOpen(true)}
              className="flex-1 flex items-center justify-center gap-1 bg-gray-800 text-white rounded-lg font-bold text-sm hover:bg-gray-900 transition-colors"
            >
               <Layers className="w-4 h-4" /> 批量管理
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">站点ID</th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">站点名称</th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">所属企业</th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">位置</th>
              <th className="px-2 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">逆变器</th>
              <th className="px-2 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">储能</th>
              <th className="px-2 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">充电桩</th>
              <th className="px-2 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">电表</th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">状态</th>
              <th className="px-4 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_SITES.map((site) => (
              <tr key={site.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 text-gray-400 text-sm font-mono">{site.id}</td>
                <td className="px-4 py-4 font-bold text-gray-900">{site.name}</td>
                <td className="px-4 py-4 text-gray-600 text-sm">{site.enterprise}</td>
                <td className="px-4 py-4 text-gray-500 text-xs max-w-[180px] truncate">{site.location}</td>
                <td className="px-2 py-4 text-center font-medium">{site.inverters}</td>
                <td className="px-2 py-4 text-center font-medium">{site.storage}</td>
                <td className="px-2 py-4 text-center font-medium">{site.chargers}</td>
                <td className="px-2 py-4 text-center font-medium">{site.meters}</td>
                <td className="px-4 py-4 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                    site.status === 'enabled' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${site.status === 'enabled' ? 'bg-green-500' : 'bg-gray-400'}`} />
                    {site.status === 'enabled' ? '已开启' : '已禁用'}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-center gap-3">
                    <button className="text-blue-600 hover:text-blue-800 font-bold text-xs flex items-center gap-1">
                      {site.status === 'enabled' ? <Power className="w-3.5 h-3.5" /> : <Settings2 className="w-3.5 h-3.5" />}
                      {site.status === 'enabled' ? '禁用' : '开启'}
                    </button>
                    <button className="text-red-600 hover:text-red-800 font-bold text-xs flex items-center gap-1">
                      <Trash2 className="w-3.5 h-3.5" /> 删除
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BatchSiteSelector 
        isOpen={isBatchSelectorOpen} 
        onClose={() => setIsBatchSelectorOpen(false)} 
        onConfirm={() => setIsBatchSelectorOpen(false)} 
      />
    </div>
  );
};

export default SiteRangeManagement;
