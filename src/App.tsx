import { ReadingRecordForm } from './components/ReadingRecordForm';
import { ReadingRecordList } from './components/ReadingRecordList';
import type { ReadingRecord } from './types/ReadingRecord';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [records, setRecords] = useLocalStorage<ReadingRecord[]>('readingRecords', []);

  const addRecord = (newRecord: Omit<ReadingRecord, 'id' | 'createdAt'>) => {
    const record: ReadingRecord = {
      ...newRecord,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    
    setRecords(prevRecords => [record, ...prevRecords]);
  };

  const deleteRecord = (id: string) => {
    if (window.confirm('この読書記録を削除しますか？')) {
      setRecords(prevRecords => prevRecords.filter(record => record.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">📚 Read Archive</h1>
          <p className="text-gray-600 mt-2">あなたの読書記録を管理しましょう</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <ReadingRecordForm onAddRecord={addRecord} />
        <ReadingRecordList records={records} onDeleteRecord={deleteRecord} />
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-500">
          <p>&copy; 2025 Read Archive. Built with React & TypeScript.</p>
        </div>
      </footer>
    </div>
  );
}

export default App
