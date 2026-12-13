import { useState, type FormEvent } from 'react';
import { AxiosError } from 'axios';
import { useAuth } from '../context/AuthContext';

export const AuthForm = () => {
  const { login, register } = useAuth();
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      if (isRegisterMode) {
        await register({
          email,
          password,
          first_name: firstName,
          last_name: lastName,
        });
      } else {
        await login({ email, password });
      }
    } catch (err) {
      if (err instanceof AxiosError && err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Wystąpił nieoczekiwany błąd połączenia z serwerem.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev);
    setError(null);
  };

  return (
    <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-xl">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-white">
          {isRegisterMode ? 'Utwórz konto' : 'Zaloguj się'}
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          {isRegisterMode
            ? 'Dołącz do IncidentFlow i zarządzaj zgłoszeniami'
            : 'Wprowadź swoje dane, aby przejść do panelu'}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegisterMode && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Imię
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Jan"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Nazwisko
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Kowalski"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jan@example.com"
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Hasło
          </label>
          <input
            type="password"
            required
            minLength={isRegisterMode ? 8 : 1}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          {isRegisterMode && (
            <p className="text-xs text-slate-500 mt-1">Minimum 8 znaków</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-medium rounded-lg transition-colors cursor-pointer"
        >
          {isSubmitting
            ? 'Przetwarzanie...'
            : isRegisterMode
            ? 'Zarejestruj się'
            : 'Zaloguj się'}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-400">
        {isRegisterMode ? 'Masz już konto?' : 'Nie masz jeszcze konta?'}{' '}
        <button
          type="button"
          onClick={toggleMode}
          className="text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
        >
          {isRegisterMode ? 'Zaloguj się' : 'Zarejestruj się'}
        </button>
      </div>
    </div>
  );
};