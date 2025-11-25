import React from 'react';
console.log('[dev] App.tsx module loaded')
import { AppProvider, useApp } from './store/AppContext';
import { TemplateSettings } from './components/TemplateSettings';
import { ItemEditor } from './components/ItemEditor';
import { CatalogPreview } from './components/CatalogPreview';
import { Layout, Image as ImageIcon, Eye } from 'lucide-react';

const MainLayout = () => {
  console.log('[dev] MainLayout render start')
  const { activeTab, setActiveTab } = useApp();

  if (activeTab === 'preview') {
    return <CatalogPreview />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">ArtCatalog</span>
            </div>
            
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('items')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full ${
                  activeTab === 'items'
                    ? 'border-indigo-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Items
              </button>
              <button
                onClick={() => setActiveTab('template')}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full ${
                  activeTab === 'template'
                    ? 'border-indigo-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <Layout className="w-4 h-4 mr-2" />
                Template
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className="inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {activeTab === 'template' && <TemplateSettings />}
        {activeTab === 'items' && <ItemEditor />}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
};

export default App;
