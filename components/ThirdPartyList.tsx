
import React, { useState } from 'react';
import { Plus, Search, Edit, Settings2, Database, Trash2, FileText } from 'lucide-react';
import { MOCK_THIRD_PARTIES } from '../constants';
import { ThirdParty, OpenType } from '../types';

interface ThirdPartyListProps {
  onNew: () => void;
  onEdit: (tp: ThirdParty) => void;
  onManageSites: (tp: ThirdParty) => void;
  onManageMetrics: (tp: ThirdParty) => void;
  onViewLogs: (tp: ThirdParty) => void;
}

const ThirdPartyList: React.FC<ThirdPartyListProps> = ({ 
  onNew, 
  onEdit, 
  onManageSites, 
  onManageMetrics,
  onViewLogs
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredParties = MOCK_THIRD_PARTIES.filter(tp => {
    const matchesSearch = tp.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || tp.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <label className="text-xs font-semibold text-gray-500 absolute -top-2 left-2 px-1 bg-white">开放对象</label>
              <input
                type="text"
                placeholder="搜索名称"
                className="h-10 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 min-w-[240px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <label className="text-xs font-semibold text-gray-500 absolute -top-2 left-2 px-1 bg-white">开放类型</label>
              <select
                className="h-10 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 min-w-[160px] appearance-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">全部</option>
                <option value={OpenType.EXTERNAL}>{OpenType.EXTERNAL}</option>
                <option value={OpenType.INTERNAL}>{OpenType.INTERNAL}</option>
              </select>
            </div>
          </div>
          
          <button 
            onClick={onNew}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm"
          >
            <Plus className="w-5 h-5" />
            新建开放对象
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">开放对象</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">开放类型</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">有效期</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredParties.map((tp) => (
              <tr key={tp.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-900">{tp.name}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                    {tp.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">
                  {tp.validityStart} ~ {tp.validityEnd}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4 text-xs">
                    <button onClick={() => onEdit(tp)} className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                      <Edit className="w-4 h-4" /> 编辑
                    </button>
                    <button onClick={() => onManageSites(tp)} className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                      <Settings2 className="w-4 h-4" /> 站点授权
                    </button>
                    <button onClick={() => onManageMetrics(tp)} className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                      <Database className="w-4 h-4" /> 数据订阅
                    </button>
                    <button onClick={() => onViewLogs(tp)} className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                      <FileText className="w-4 h-4" /> 接口日志
                    </button>
                    <button className="text-red-600 hover:text-red-800 font-bold flex items-center gap-1">
                      <Trash2 className="w-4 h-4" /> 删除
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredParties.length === 0 && (
          <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <Search className="w-8 h-8" />
             </div>
             <p className="text-gray-500 font-medium italic">未发现匹配的开放对象</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThirdPartyList;
