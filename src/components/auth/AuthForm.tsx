import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Feather } from 'lucide-react';
import { signIn, signUp } from '../../lib/supabase';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';

type AuthMode = 'login' | 'signup' | 'forgot';

const AuthForm: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) throw error;
        navigate('/dashboard');
      } else if (mode === 'signup') {
        const { error } = await signUp(email, password);
        if (error) throw error;
        const { error: signInError } = await signIn(email, password);
        if (signInError) throw signInError;
        navigate('/dashboard');
      } else if (mode === 'forgot') {
        setMessage('If your email exists in our system, you will receive a reset link.');
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 p-4">
      <Card className="w-full max-w-md p-8">
        {/* SnippetNest Logo and Name */}
        <div className="text-center mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-3 text-purple-600 hover:text-purple-700 transition-colors group"
          >
            <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
              <Feather className="w-8 h-8" />
            </div>
            <span className="text-2xl font-bold">SnippetNest</span>
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {mode === 'login' ? 'Welcome Back' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
          </h1>
          <p className="text-gray-600">
            {mode === 'login' 
              ? 'Sign in to access your snippets' 
              : mode === 'signup' 
              ? 'Join SnippetNest to organize your content'
              : 'Enter your email to receive a reset link'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-50 text-green-700 p-3 rounded-md mb-4">
            {message}
          </div>
        )}

        <form onSubmit={handleAuth}>
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your@email.com"
          />
          
          {mode !== 'forgot' && (
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              minLength={6}
            />
          )}

          <Button 
            type="submit" 
            fullWidth 
            isLoading={loading}
            className="mt-2"
          >
            {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Send Reset Link'}
          </Button>
        </form>

        {/* Legal Disclaimer for Signup */}
        {mode === 'signup' && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              By signing up, you agree to our{' '}
              <Link 
                to="/terms" 
                className="text-purple-600 hover:text-purple-800 underline"
              >
                Terms & Conditions
              </Link>
              {' '}and{' '}
              <Link 
                to="/privacy" 
                className="text-purple-600 hover:text-purple-800 underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        )}

        <div className="mt-6 text-center">
          {mode === 'login' ? (
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                className="text-purple-600 hover:text-purple-800 font-medium"
                onClick={() => setMode('signup')}
              >
                Sign up
              </button>
              {' | '}
              <button
                type="button"
                className="text-purple-600 hover:text-purple-800 font-medium"
                onClick={() => setMode('forgot')}
              >
                Forgot password?
              </button>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button
                type="button"
                className="text-purple-600 hover:text-purple-800 font-medium"
                onClick={() => setMode('login')}
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AuthForm;