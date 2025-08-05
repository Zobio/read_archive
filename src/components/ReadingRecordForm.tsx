import React, { useState } from 'react';
import type { ReadingRecord } from '../types/ReadingRecord';

interface ReadingRecordFormProps {
  onAddRecord: (record: Omit<ReadingRecord, 'id' | 'createdAt'>) => void;
}

export const ReadingRecordForm: React.FC<ReadingRecordFormProps> = ({ onAddRecord }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    bookTitle: '',
    startPage: '',
    endPage: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.bookTitle || !formData.startPage || !formData.endPage) {
      alert('すべての項目を入力してください');
      return;
    }

    const startPage = parseInt(formData.startPage);
    const endPage = parseInt(formData.endPage);

    if (startPage <= 0 || endPage <= 0 || startPage > endPage) {
      alert('正しいページ番号を入力してください');
      return;
    }

    onAddRecord({
      date: formData.date,
      bookTitle: formData.bookTitle,
      startPage,
      endPage
    });

    setFormData({
      date: new Date().toISOString().split('T')[0],
      bookTitle: '',
      startPage: '',
      endPage: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">読書記録を追加</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            日付
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="bookTitle" className="block text-sm font-medium text-gray-700 mb-1">
            本のタイトル
          </label>
          <input
            type="text"
            id="bookTitle"
            name="bookTitle"
            value={formData.bookTitle}
            onChange={handleChange}
            placeholder="本のタイトルを入力"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="startPage" className="block text-sm font-medium text-gray-700 mb-1">
            開始ページ
          </label>
          <input
            type="number"
            id="startPage"
            name="startPage"
            value={formData.startPage}
            onChange={handleChange}
            placeholder="1"
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="endPage" className="block text-sm font-medium text-gray-700 mb-1">
            終了ページ
          </label>
          <input
            type="number"
            id="endPage"
            name="endPage"
            value={formData.endPage}
            onChange={handleChange}
            placeholder="10"
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        記録を追加
      </button>
    </form>
  );
};