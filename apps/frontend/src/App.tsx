import { useAuth } from './context/AuthContext';
import { AuthForm } from './components/AuthForm';

export default function App() {
  const { userId, isLoading, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-300 flex items-center justify-center">
        Weryfikacja sesji...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      {userId ? (
        <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-xl p-8 text-center shadow-xl">
          <h1 className="text-2xl font-bold mb-2">Zalogowano pomyślnie</h1>
          <p className="text-slate-400 mb-6">
            Twoje ID użytkownika: <span className="text-white font-mono">{userId}</span>
          </p>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors cursor-pointer"
          >
            Wyloguj się
          </button>
        </div>
      ) : (
        <AuthForm />
      )}
    </div>
  );
}