import React, { useRef } from 'react';
import { useApp } from '../store/AppContext';
import type { PaintingItem } from '../types';
import { Upload, Trash2, Plus, Wand2, Loader2 } from 'lucide-react';

export const ItemEditor: React.FC = () => {
  const { items, addItems, updateItem, removeItems, setActiveTab, generateTitles, isAIProcessing } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    let loadedCount = 0;
    const totalFiles = files.length;
    const newItems: PaintingItem[] = [];

    Array.from(files).forEach((file, index) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result as string;
        const item: PaintingItem = {
          id: `${Date.now()}-${index}`,
          imageReference: URL.createObjectURL(file),
          imageBase64: base64Data,
          mimeType: file.type,
          sku: `SKU-${Math.floor(Math.random() * 10000)}`,
          title: '',
          artist: '',
          collection: '',
          size: '',
          medium: '',
          price: '',
          currency: '₹',
          availability: 'Available',
          description: '',
        };
        newItems.push(item);
        loadedCount++;

        // Add items once all files are loaded
        if (loadedCount === totalFiles) {
          addItems(newItems);
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="bg-indigo-50 p-6 rounded-full mb-4">
          <Upload className="w-12 h-12 text-indigo-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Start your catalog</h3>
        <p className="text-gray-500 max-w-sm mb-6">
          Upload your painting images to begin. We'll automatically create item cards for each image.
        </p>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-lg"
        >
          Upload Images
        </button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          multiple
          accept="image/*"
          onChange={handleFileUpload}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 pb-32">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Collection Items ({items.length})
        </h2>
        <div className="flex gap-3 flex-wrap">
          <button
             onClick={generateTitles}
             disabled={isAIProcessing}
             className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-md text-sm font-medium hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {isAIProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            Auto Generate Item Titles
          </button>
          <button
             onClick={() => fileInputRef.current?.click()}
             className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Plus className="w-4 h-4" /> Add More
          </button>
          <button
             onClick={() => setActiveTab('preview')}
             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
          >
             Generate Catalog
          </button>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        multiple
        accept="image/*"
        onChange={handleFileUpload}
      />

      <div className="grid grid-cols-1 gap-6">
        {items.map((item: any, index: number) => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row">
            {/* Image Preview */}
            <div className="w-full md:w-48 h-48 md:h-auto bg-gray-100 flex-shrink-0 relative group">
              <img
                src={item.imageReference}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>

            {/* Edit Form */}
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-2">
                   <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-mono">#{index + 1}</span>
                   <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-mono">ID: {item.sku}</span>
                 </div>
                 <button
                   onClick={() => removeItems([item.id])}
                   className="text-red-400 hover:text-red-600 p-1"
                   title="Remove item"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-500 uppercase">Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, { title: e.target.value })}
                    className="w-full mt-1 border-b border-gray-200 focus:border-indigo-500 outline-none py-1 font-medium text-gray-900 bg-transparent"
                    placeholder="Untitled"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase">Artist</label>
                   <input
                    type="text"
                    value={item.artist}
                    onChange={(e) => updateItem(item.id, { artist: e.target.value })}
                    className="w-full mt-1 border-b border-gray-200 focus:border-indigo-500 outline-none py-1 text-gray-900 bg-transparent"
                    placeholder="Artist Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase">Medium</label>
                   <input
                    type="text"
                    value={item.medium}
                    onChange={(e) => updateItem(item.id, { medium: e.target.value })}
                    className="w-full mt-1 border-b border-gray-200 focus:border-indigo-500 outline-none py-1 text-gray-900 bg-transparent"
                    placeholder="e.g. Oil on Canvas"
                  />
                </div>
                <div>
                   <label className="block text-xs font-medium text-gray-500 uppercase">Size</label>
                   <input
                    type="text"
                    value={item.size}
                    onChange={(e) => updateItem(item.id, { size: e.target.value })}
                    className="w-full mt-1 border-b border-gray-200 focus:border-indigo-500 outline-none py-1 text-gray-900 bg-transparent"
                    placeholder='e.g. 24" x 36"'
                  />
                </div>
                <div>
                   <label className="block text-xs font-medium text-gray-500 uppercase">Price</label>
                   <input
                    type="text"
                    value={item.price}
                    onChange={(e) => updateItem(item.id, { price: e.target.value })}
                    className="w-full mt-1 border-b border-gray-200 focus:border-indigo-500 outline-none py-1 text-gray-900 bg-transparent"
                    placeholder="e.g. 500"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
