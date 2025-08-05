import React from 'react';
import type { ReadingRecord } from '../types/ReadingRecord';

interface ReadingRecordListProps {
  records: ReadingRecord[];
  onDeleteRecord: (id: string) => void;
}

export const ReadingRecordList: React.FC<ReadingRecordListProps> = ({ records, onDeleteRecord }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculatePagesRead = (startPage: number, endPage: number) => {
    return endPage - startPage + 1;
  };

  if (records.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-500">まだ読書記録がありません。上のフォームから記録を追加してください。</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b">
        <h2 className="text-xl font-bold text-gray-800">読書記録履歴</h2>
        <p className="text-sm text-gray-600 mt-1">
          総記録数: {records.length}件 | 
          総読書ページ数: {records.reduce((total, record) => total + calculatePagesRead(record.startPage, record.endPage), 0)}ページ
        </p>
      </div>
      
      <div className="divide-y divide-gray-200">
        {records.map((record) => (
          <div key={record.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {formatDate(record.date)}
                  </span>
                  <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {calculatePagesRead(record.startPage, record.endPage)}ページ
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {record.bookTitle}
                </h3>
                
                <p className="text-gray-600">
                  {record.startPage}ページ ～ {record.endPage}ページ
                </p>
              </div>
              
              <button
                onClick={() => onDeleteRecord(record.id)}
                className="ml-4 text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition-colors"
                title="記録を削除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};