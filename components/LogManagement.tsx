
import React, { useState, useMemo } from 'react';
import { Search, RotateCcw, FileText, Clock, ExternalLink, ArrowRight, ArrowLeft } from 'lucide-react';
import { MOCK_LOGS } from '../constants';
import { LogType, ThirdParty } from '../types';

interface LogManagementProps {
  thirdParty?: ThirdParty;
  onBack?: () => void;
}

const LogManagement: React.FC<LogManagementProps> = ({ thirdParty, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredLogs = useMemo(() => {
    return MOCK_LOGS.filter(log => {
      // If thirdParty is provided, only show logs for that party
      const matchesParty = !thirdParty || log.thirdPartyName === thirdParty.name;
      const matchesSearch = log.thirdPartyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           log.endpoint.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || log.type === typeFilter;
      const matchesStatus = statusFilter === 'all' || log.status === statusFilter;
      return matchesParty && matchesSearch && matchesType && matchesStatus;
    });
  }, [thirdParty, searchTerm, typeFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header with Back button if specifically viewing for a third party */}
      {thirdParty && onBack && (
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">开放对象接口日志</h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 font-medium">
               <span>对象名称：<span className="text-blue-600">{thirdParty.name}</span></span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">搜索接口 / 内容</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索接口路径"
                className="h-10 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-sm min-w-[280px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {!thirdParty && (
             <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">开放对象</label>
                <input
                  type="text"
                  placeholder="搜索对象名称"
                  className="h-10 px-3 border border-gray-300 rounded-lg outline-none text-sm min-w-[180px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">日志类型</label>
            <select
              className="h-10 px-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm min-w-[140px]"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">全部类型</option>
              <option value={LogType.CALL}>{LogType.CALL}</option>
              <option value={LogType.PUSH}>{LogType.PUSH}</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">执行状态</label>
            <select
              className="h-10 px-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm min-w-[140px]"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">全部状态</option>
              <option value="success">成功</option>
              <option value="failure">失败</option>
            </select>
          </div>

          <button 
            onClick={() => {
              setSearchTerm('');
              setTypeFilter('all');
              setStatusFilter('all');
            }}
            className="h-10 px-4 flex items-center gap-2 bg-gray-50 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors text-sm font-bold"
          >
            <RotateCcw className="w-4 h-4" /> 重置
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50/80 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">请求时间</th>
              {!thirdParty && <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">开放对象</th>}
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">类型</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">接口路径</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">耗时</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-4 text-sm text-gray-500 font-mono whitespace-nowrap">{log.timestamp}</td>
                {!thirdParty && (
                  <td className="px-6 py-4 font-bold text-gray-900">{log.thirdPartyName}</td>
                )}
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${
                    log.type === LogType.CALL ? 'text-purple-600' : 'text-blue-600'
                  }`}>
                    {log.type === LogType.CALL ? <ExternalLink className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    {log.type}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded font-mono font-bold">
                    {log.endpoint}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {log.duration}ms
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    log.status === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${log.status === 'success' ? 'bg-green-500' : 'bg-red-500'}`} />
                    {log.status === 'success' ? '成功' : '失败'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredLogs.length === 0 && (
          <div className="p-20 text-center flex flex-col items-center justify-center gap-4 bg-white">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
              <FileText className="w-8 h-8" />
            </div>
            <p className="text-gray-400 font-medium italic">未发现日志记录</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogManagement;
