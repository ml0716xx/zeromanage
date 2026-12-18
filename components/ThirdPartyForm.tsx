
import React from 'react';
import { X, Calendar } from 'lucide-react';
import { ThirdParty, OpenType } from '../types';

interface ThirdPartyFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: ThirdParty | null;
}

const ThirdPartyForm: React.FC<ThirdPartyFormProps> = ({ isOpen, onClose, initialData }) => {
  if (!isOpen) return null;

  const isEdit = !!initialData;

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative w-[520px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between shrink-0">
          <h2 className="text-xl font-bold text-gray-900">{isEdit ? '编辑开放对象' : '新建开放对象'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-8 space-y-8">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">开放对象名称 <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="请输入开放对象名称"
              className="w-full h-11 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              defaultValue={initialData?.name || ''}
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">应用 ID</label>
            <input 
              type="text" 
              readOnly
              className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed"
              value={initialData?.appId || '系统自动生成'}
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">应用密钥</label>
            <input 
              type="text" 
              readOnly
              className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed"
              value={initialData?.appSecret || '系统自动生成'}
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">开放类型 <span className="text-red-500">*</span></label>
            <div className="flex items-center gap-2">
                <input type="checkbox" id="openType" checked readOnly className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                <label htmlFor="openType" className="text-sm font-medium text-gray-700">对外开放</label>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">开放有效期 <span className="text-red-500">*</span></label>
            <div className="space-y-3">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="date" 
                  className="w-full h-11 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  defaultValue={initialData?.validityStart}
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="date" 
                  className="w-full h-11 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  defaultValue={initialData?.validityEnd}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-4 bg-gray-50 shrink-0">
          <button 
            onClick={onClose}
            className="flex-1 h-11 px-6 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold text-gray-700 transition-colors shadow-sm"
          >
            取消
          </button>
          <button className="flex-1 h-11 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-sm">
            {isEdit ? '保存修改' : '创建对象'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThirdPartyForm;
