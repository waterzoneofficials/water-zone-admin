import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User as UserIcon, ArrowRight } from 'lucide-react';
import { authService } from '../services/authService';

export function Login() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const otpInputs = useRef<Array<HTMLInputElement | null>>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (otpSent) {
      otpInputs.current[0]?.focus();
    }
  }, [otpSent]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (otpSent) {
        await authService.verifyOtp(email, otp, rememberMe);
        navigate('/');
      } else {
        await authService.requestOtp(email);
        setOtpSent(true);
      }
    } catch (requestError: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(requestError)
        ? requestError.response?.data?.message || requestError.message
        : requestError instanceof Error
          ? requestError.message
          : 'Unable to complete sign in. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const nextOtp = otp.split('');
    nextOtp[index] = digit;
    setOtp(nextOtp.join('').slice(0, 6));
    if (digit && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedOtp = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedOtp) {
      event.preventDefault();
      setOtp(pastedOtp);
      otpInputs.current[Math.min(pastedOtp.length, 5)]?.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#eff6ff] via-[#dbeafe] to-[#bfdbfe] font-sans p-4 sm:p-6">

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Layered Decorative Wave SVGs */}
        <svg className="absolute bottom-0 w-full h-[36vh] min-h-[300px] text-blue-500/10" preserveAspectRatio="none" viewBox="0 0 1440 320" fill="currentColor">
          <path d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,176C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        <svg className="absolute bottom-0 w-full h-[24vh] min-h-[200px] text-primary-600/15" preserveAspectRatio="none" viewBox="0 0 1440 320" fill="currentColor">
          <path d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,202.7C840,203,960,181,1080,154.7C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
        </svg>

        {/* Ambient Blurred Water Glows */}
        <div className="absolute top-[15%] left-[10%] w-72 h-72 bg-blue-300/40 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-primary-400/30 rounded-full blur-[100px]"></div>
        <div className="absolute top-[40%] right-[25%] w-48 h-48 bg-white/60 rounded-full blur-[50px]"></div>
      </div>

      <div className="w-full max-w-[460px] z-10 flex flex-col items-center">



        {/* Login Card */}
        <div className="w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] border border-white p-8 sm:p-10 transition-all">
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <img src="/water-zone.png" alt="RO Water Reminders Logo" className="w-70 h-15 object-contain mb-10" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">RO Water Reminders</h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">Admin Portal & Service Management</p>
          </div>
          <form className="space-y-5" onSubmit={handleLogin}>
            {error && (
              <div className="p-3 text-xs sm:text-sm font-medium text-rose-600 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></span>
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-600 text-slate-400">
                    <UserIcon className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    disabled={otpSent}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              {otpSent && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Verification Code</label>
                  <div className="flex gap-2 sm:gap-3" role="group" aria-label="Six-digit verification code">
                    {Array.from({ length: 6 }, (_, index) => (
                      <input
                        key={index}
                        ref={(input) => { otpInputs.current[index] = input; }}
                        type="text"
                        required
                        inputMode="numeric"
                        autoComplete={index === 0 ? 'one-time-code' : 'off'}
                        aria-label={`Verification code digit ${index + 1}`}
                        value={otp[index] || ''}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Backspace' && !otp[index] && index > 0) {
                            otpInputs.current[index - 1]?.focus();
                          }
                        }}
                        onPaste={handleOtpPaste}
                        className="h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/50 text-center text-lg font-semibold text-slate-900 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Code sent to {email}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtp('');
                        setError('');
                      }}
                      className="font-semibold text-primary-600 hover:text-primary-700"
                    >
                      Change email
                    </button>
                  </div>
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 font-medium">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              Remember me
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative group bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-md shadow-primary-600/25 hover:shadow-lg hover:shadow-primary-600/35 hover:-translate-y-0.5 flex items-center justify-center gap-2 overflow-hidden disabled:opacity-75 disabled:hover:translate-y-0"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isLoading ? (
                  <>{otpSent ? 'Verifying...' : 'Sending code...'}</>
                ) : (
                  <>
                    {otpSent ? 'Verify code and continue' : 'Send verification code'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite] z-0"></div>
            </button>
          </form>

        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
