import React, { useRef } from 'react';
import { useApp } from '../store/AppContext';
import type { TemplateSettings as ITemplateSettings, OrientationMode } from '../types';
import { Layout, Type, User, AlignLeft, Grid, Image as ImageIcon, Upload, X } from 'lucide-react';

export const TemplateSettings: React.FC = () => {
  const { template, setTemplate } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (section: Exclude<keyof ITemplateSettings, 'orientation'>, key: string, value: any) => {
    setTemplate({
      ...template,
      [section]: {
        ...template[section],
        [key]: value,
      },
    });
  };

  const handleBrandChange = (key: string, value: any) => {
    setTemplate({
      ...template,
      brand: {
        ...template.brand,
        [key]: value,
      },
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleBrandChange('logo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-32">
      <div className="border-b pb-4 border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Layout className="w-6 h-6 text-indigo-600" />
          Template Configuration
        </h2>
        <p className="text-gray-500 mt-1">Customize how your catalog looks and feels.</p>
      </div>

      {/* Brand Identity */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-gray-500" /> Brand & Identity
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* Logo Upload */}
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-2">Company Logo</label>
             <div className="flex items-start gap-4">
                <div className="w-24 h-24 bg-gray-100 rounded-lg border border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative group">
                  {template.brand.logo ? (
                    <>
                      <img src={template.brand.logo} alt="Logo" className="w-full h-full object-contain p-2" />
                      <button 
                        onClick={() => handleBrandChange('logo', '')}
                        className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </>
                  ) : (
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                   <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Logo
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Upload a high-quality PNG or JPG. Recommended transparent background.
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleLogoUpload}
                  />
                </div>
             </div>
           </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Catalog Title</label>
            <input
              type="text"
              value={template.brand.title}
              onChange={(e) => handleBrandChange('title', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Subtitle</label>
            <input
              type="text"
              value={template.brand.subtitle}
              onChange={(e) => handleBrandChange('subtitle', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand Name</label>
            <input
              type="text"
              value={template.brand.name}
              onChange={(e) => handleBrandChange('name', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Logo Position</label>
            <select
              value={template.brand.logoPosition}
              onChange={(e) => handleBrandChange('logoPosition', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="top-left">Top Left</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="bottom-right">Bottom Right</option>
            </select>
          </div>
        </div>
      </section>

      {/* Page Layout */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Grid className="w-5 h-5 text-gray-500" /> Page Layout
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-3">
             <label className="block text-sm font-medium text-gray-700 mb-2">Orientation Mode</label>
             <div className="flex gap-4">
                {(['portrait_A4', 'landscape_1920x1080', 'square_1_1'] as OrientationMode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTemplate({ ...template, orientation: mode })}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                      template.orientation === mode
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {mode.replace('_', ' ').replace('_', ' ').toUpperCase()}
                  </button>
                ))}
             </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Items Per Page</label>
            <input
              type="number"
              min={1}
              max={12}
              value={template.layout.itemsPerPage}
              onChange={(e) => handleChange('layout', 'itemsPerPage', parseInt(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Columns</label>
            <input
              type="number"
              min={1}
              max={4}
              value={template.layout.columns}
              onChange={(e) => handleChange('layout', 'columns', parseInt(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Gap (units)</label>
            <input
              type="number"
              min={0}
              max={10}
              value={template.layout.gap}
              onChange={(e) => handleChange('layout', 'gap', parseInt(e.target.value))}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
        </div>
      </section>

      {/* Typography & Colors */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Type className="w-5 h-5 text-gray-500" /> Typography & Colors
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
            <label className="block text-sm font-medium text-gray-700">Heading Font</label>
            <select
              value={template.typography.headingFont}
              onChange={(e) => handleChange('typography', 'headingFont', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="Playfair Display">Playfair Display (Serif)</option>
              <option value="Inter">Inter (Sans)</option>
              <option value="Montserrat">Montserrat (Geometric)</option>
              <option value="Roboto">Roboto (Neutral)</option>
            </select>
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700">Body Font</label>
            <select
              value={template.typography.bodyFont}
              onChange={(e) => handleChange('typography', 'bodyFont', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="Inter">Inter</option>
              <option value="Roboto">Roboto</option>
              <option value="Montserrat">Montserrat</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Primary Color</label>
            <div className="flex items-center gap-2 mt-1">
              <input
                type="color"
                value={template.typography.primaryColor}
                onChange={(e) => handleChange('typography', 'primaryColor', e.target.value)}
                className="h-8 w-16 p-0 border rounded overflow-hidden"
              />
              <span className="text-sm text-gray-500">{template.typography.primaryColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Secondary Color</label>
            <div className="flex items-center gap-2 mt-1">
              <input
                type="color"
                value={template.typography.secondaryColor}
                onChange={(e) => handleChange('typography', 'secondaryColor', e.target.value)}
                className="h-8 w-16 p-0 border rounded overflow-hidden"
              />
              <span className="text-sm text-gray-500">{template.typography.secondaryColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Default Currency</label>
            <input
              type="text"
              value={template.typography.defaultCurrency || '₹'}
              onChange={(e) => handleChange('typography', 'defaultCurrency', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              placeholder="₹"
            />
            <p className="text-xs text-gray-500 mt-1">Symbol used for all prices (e.g., ₹, $, €)</p>
          </div>
        </div>
      </section>

      {/* Footer Settings */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <AlignLeft className="w-5 h-5 text-gray-500" /> Footer Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Left Side Text</label>
            <div className="space-y-2">
              {(template.brand.footer?.leftText || []).map((text: string, idx: number) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => {
                      const updated = [...(template.brand.footer?.leftText || [])];
                      updated[idx] = e.target.value;
                      handleBrandChange('footer', {
                        ...(template.brand.footer || {}),
                        leftText: updated,
                      });
                    }}
                    placeholder={`Line ${idx + 1}`}
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                  />
                  <button
                    onClick={() => {
                      const updated = (template.brand.footer?.leftText || []).filter((_: string, i: number) => i !== idx);
                      handleBrandChange('footer', {
                        ...(template.brand.footer || {}),
                        leftText: updated,
                      });
                    }}
                    className="px-2 py-1 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  handleBrandChange('footer', {
                    ...(template.brand.footer || {}),
                    leftText: [...(template.brand.footer?.leftText || []), ''],
                  });
                }}
                className="text-xs px-3 py-1 border border-indigo-300 text-indigo-600 rounded hover:bg-indigo-50"
              >
                + Add Line
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Right Side Text</label>
            <div className="space-y-2">
              {(template.brand.footer?.rightText || []).map((text: string, idx: number) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => {
                      const updated = [...(template.brand.footer?.rightText || [])];
                      updated[idx] = e.target.value;
                      handleBrandChange('footer', {
                        ...(template.brand.footer || {}),
                        rightText: updated,
                      });
                    }}
                    placeholder={`Line ${idx + 1}`}
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                  />
                  <button
                    onClick={() => {
                      const updated = (template.brand.footer?.rightText || []).filter((_: string, i: number) => i !== idx);
                      handleBrandChange('footer', {
                        ...(template.brand.footer || {}),
                        rightText: updated,
                      });
                    }}
                    className="px-2 py-1 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  handleBrandChange('footer', {
                    ...(template.brand.footer || {}),
                    rightText: [...(template.brand.footer?.rightText || []), ''],
                  });
                }}
                className="text-xs px-3 py-1 border border-indigo-300 text-indigo-600 rounded hover:bg-indigo-50"
              >
                + Add Line
              </button>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showFooterLogo"
                checked={template.brand.footer?.showLogo || false}
                onChange={(e) => {
                  handleBrandChange('footer', {
                    ...(template.brand.footer || {}),
                    showLogo: e.target.checked,
                  });
                }}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="showFooterLogo" className="text-sm font-medium text-gray-700">Show Logo in Footer</label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Logo Position</label>
              <select
                value={template.brand.footer?.logoPosition || 'center'}
                onChange={(e) => {
                  handleBrandChange('footer', {
                    ...(template.brand.footer || {}),
                    logoPosition: e.target.value as 'left' | 'center' | 'right',
                  });
                }}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Item Card Style */}
      <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <AlignLeft className="w-5 h-5 text-gray-500" /> Item Card Style
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Layout & Image</h4>
          </div>
          
          <div className="flex items-center gap-2">
             <input
              type="checkbox"
              id="showBorder"
              checked={template.itemCard.showBorder}
              onChange={(e) => handleChange('itemCard', 'showBorder', e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
             />
             <label htmlFor="showBorder" className="text-sm font-medium text-gray-700">Show Image Border</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Image Fit</label>
            <select
              value={template.itemCard.fit}
              onChange={(e) => handleChange('itemCard', 'fit', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="cover">Cover (Fill)</option>
              <option value="contain">Contain (Fit)</option>
            </select>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700">Image Aspect Ratio</label>
             <select
              value={template.itemCard.aspectRatio || '1:1'}
              onChange={(e) => handleChange('itemCard', 'aspectRatio', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="1:1">Square (1:1)</option>
              <option value="4:3">Landscape (4:3)</option>
              <option value="3:4">Portrait (3:4)</option>
              <option value="16:9">Wide (16:9)</option>
            </select>
          </div>

           <div className="col-span-2 mt-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Alignment</h4>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Content Alignment</label>
             <select
              value={template.itemCard.alignment}
              onChange={(e) => handleChange('itemCard', 'alignment', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">Aligns the image and text block within the grid cell.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Text Alignment</label>
             <select
              value={template.itemCard.textAlignment || 'left'}
              onChange={(e) => handleChange('itemCard', 'textAlignment', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
              <option value="justify">Justify</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">Aligns the text content itself.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
