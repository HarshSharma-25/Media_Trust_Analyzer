import React, { useState, useRef } from 'react';
import { Upload, FileText, Download, AlertCircle, CheckCircle } from 'lucide-react';
import { TrainingDataItem } from '../../types';

interface DataUploadProps {
  onDataUpload: (data: TrainingDataItem[]) => void;
}

export function DataUpload({ onDataUpload }: DataUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [uploadedCount, setUploadedCount] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = async (files: File[]) => {
    setUploadStatus('processing');
    
    try {
      const allData: TrainingDataItem[] = [];
      
      for (const file of files) {
        if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
          const csvData = await parseCSV(file);
          allData.push(...csvData);
        } else if (file.type === 'application/json' || file.name.endsWith('.json')) {
          const jsonData = await parseJSON(file);
          allData.push(...jsonData);
        }
      }
      
      if (allData.length > 0) {
        onDataUpload(allData);
        setUploadedCount(allData.length);
        setUploadStatus('success');
      } else {
        setUploadStatus('error');
      }
    } catch (error) {
      setUploadStatus('error');
    }
  };

  const parseCSV = async (file: File): Promise<TrainingDataItem[]> => {
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    const data: TrainingDataItem[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length >= 2) {
        data.push({
          id: `csv-${i}`,
          text: values[headers.indexOf('text') || 0]?.replace(/"/g, '') || '',
          label: values[headers.indexOf('label') || 1]?.replace(/"/g, '') || '',
          source: 'csv_upload',
          created_at: new Date().toISOString(),
        });
      }
    }
    
    return data;
  };

  const parseJSON = async (file: File): Promise<TrainingDataItem[]> => {
    const text = await file.text();
    const jsonData = JSON.parse(text);
    
    if (Array.isArray(jsonData)) {
      return jsonData.map((item, index) => ({
        id: `json-${index}`,
        text: item.text || item.content || '',
        label: item.label || item.classification || '',
        source: 'json_upload',
        created_at: new Date().toISOString(),
      }));
    }
    
    return [];
  };

  const downloadTemplate = () => {
    const csvContent = 'text,label\n"Sample news article text here","Real"\n"Another article example","Fake"';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'training_data_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-blue-400 bg-blue-50'
            : uploadStatus === 'success'
            ? 'border-green-400 bg-green-50'
            : uploadStatus === 'error'
            ? 'border-red-400 bg-red-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".csv,.json"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          {uploadStatus === 'processing' ? (
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto"></div>
          ) : uploadStatus === 'success' ? (
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
          ) : uploadStatus === 'error' ? (
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
          ) : (
            <Upload className="h-12 w-12 text-gray-400 mx-auto" />
          )}
          
          <div>
            {uploadStatus === 'processing' && (
              <p className="text-blue-600 font-medium">Processing files...</p>
            )}
            {uploadStatus === 'success' && (
              <div>
                <p className="text-green-600 font-medium">Successfully uploaded!</p>
                <p className="text-sm text-gray-600">{uploadedCount} training samples added</p>
              </div>
            )}
            {uploadStatus === 'error' && (
              <p className="text-red-600 font-medium">Upload failed. Please check file format.</p>
            )}
            {uploadStatus === 'idle' && (
              <div>
                <p className="text-lg font-medium text-gray-900">
                  Drop your training files here
                </p>
                <p className="text-gray-600">or click to browse</p>
              </div>
            )}
          </div>
          
          <div className="text-sm text-gray-500">
            Supports CSV and JSON files
          </div>
        </div>
      </div>

      {/* Format Instructions */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          File Format Requirements
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-800 mb-2">CSV Format</h4>
            <div className="bg-white rounded border p-3 text-sm font-mono">
              text,label<br/>
              "Article content here","Real"<br/>
              "Another article","Fake"
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-800 mb-2">JSON Format</h4>
            <div className="bg-white rounded border p-3 text-sm font-mono">
              [<br/>
              &nbsp;&nbsp;{"{"}"text": "Article...", "label": "Real"{"}"}<br/>
              ]
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Labels should be: "Real", "Fake", "Biased", "Neutral"
          </p>
          <button
            onClick={downloadTemplate}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            <span>Download Template</span>
          </button>
        </div>
      </div>
    </div>
  );
}