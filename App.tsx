
import React, { useState } from 'react';
import Layout from './components/Layout';
import ThirdPartyList from './components/ThirdPartyList';
import ThirdPartyForm from './components/ThirdPartyForm';
import SiteRangeManagement from './components/SiteRangeManagement';
import MetricMaintenance from './components/MetricMaintenance';
import LogManagement from './components/LogManagement';
import { ThirdParty } from './types';
import { Settings2 } from 'lucide-react';

enum ViewState {
  LIST,
  SITE_MANAGEMENT,
  METRIC_MAINTENANCE,
  LOGS,
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('external');
  const [viewState, setViewState] = useState<ViewState>(ViewState.LIST);
  const [selectedThirdParty, setSelectedThirdParty] = useState<ThirdParty | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editData, setEditData] = useState<ThirdParty | null>(null);

  const handleNew = () => {
    setEditData(null);
    setIsFormOpen(true);
  };

  const handleEdit = (tp: ThirdParty) => {
    setEditData(tp);
    setIsFormOpen(true);
  };

  const handleManageSites = (tp: ThirdParty) => {
    setSelectedThirdParty(tp);
    setViewState(ViewState.SITE_MANAGEMENT);
  };

  const handleManageMetrics = (tp: ThirdParty) => {
    setSelectedThirdParty(tp);
    setViewState(ViewState.METRIC_MAINTENANCE);
  };

  const handleViewLogs = (tp: ThirdParty) => {
    setSelectedThirdParty(tp);
    setViewState(ViewState.LOGS);
  };

  const renderContent = () => {
    // Default modules in development
    if (activeTab !== 'external') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
            <Settings2 className="w-10 h-10" />
          </div>
          <p className="text-xl font-medium italic">该模块正在规划中...</p>
        </div>
      );
    }

    // External Data Permission Module Views
    switch (viewState) {
      case ViewState.SITE_MANAGEMENT:
        return selectedThirdParty ? (
          <SiteRangeManagement 
            thirdParty={selectedThirdParty} 
            onBack={() => setViewState(ViewState.LIST)} 
          />
        ) : null;
      case ViewState.METRIC_MAINTENANCE:
        return selectedThirdParty ? (
          <MetricMaintenance 
            thirdParty={selectedThirdParty} 
            onBack={() => setViewState(ViewState.LIST)} 
          />
        ) : null;
      case ViewState.LOGS:
        return selectedThirdParty ? (
          <LogManagement 
            thirdParty={selectedThirdParty} 
            onBack={() => setViewState(ViewState.LIST)} 
          />
        ) : null;
      case ViewState.LIST:
      default:
        return (
          <ThirdPartyList 
            onNew={handleNew} 
            onEdit={handleEdit} 
            onManageSites={handleManageSites} 
            onManageMetrics={handleManageMetrics}
            onViewLogs={handleViewLogs}
          />
        );
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={(id) => {
      setActiveTab(id);
      setViewState(ViewState.LIST);
    }}>
      {renderContent()}
      
      <ThirdPartyForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        initialData={editData}
      />
    </Layout>
  );
};

export default App;
