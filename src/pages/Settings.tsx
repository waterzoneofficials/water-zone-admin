import React, { useEffect, useState } from 'react';
import {
  Settings as SettingsIcon, Building2, CheckCircle
} from 'lucide-react';
import axios from 'axios';
import { authService } from '../services/authService';

export function Settings() {
  const [name, setName] = useState('');
  const [companyname, setCompanyname] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const profile = await authService.getProfile();
        if (isMounted) {
          setName(profile.name);
          setCompanyname(profile.companyname);
          setMobile(profile.mobile);
          setEmail(profile.email);
          setAddress(profile.address);
        }
      } catch (requestError: unknown) {
        const message = axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message || requestError.message
          : requestError instanceof Error
            ? requestError.message
            : 'Unable to load profile. Please try again.';
        if (isMounted) setError(message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      await authService.updateProfile({ name, mobile, companyname, address });
      setSuccess('Profile updated successfully.');
    } catch (requestError: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(requestError)
        ? requestError.response?.data?.message || requestError.message
        : requestError instanceof Error
          ? requestError.message
          : 'Unable to update profile. Please try again.';
      setError(message);
      setSuccess('');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-primary-100 text-primary-600 flex items-center justify-center rounded-xl">
          <SettingsIcon className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">Settings</h1>
          <p className="text-sm text-gray-500 font-medium">Manage your application settings and preferences.</p>
        </div>
      </div>

      <div className="space-y-6">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Company Details */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary-600" /> Company Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
              <div className="space-y-1.5">
                <label htmlFor="profile-company" className="text-[13px] font-bold text-gray-700">Business Name <span className="text-red-500">*</span></label>
                <input id="profile-company" type="text" required value={companyname} onChange={(event) => setCompanyname(event.target.value)} disabled={isLoading || isSaving} className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors disabled:bg-gray-50" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-name" className="text-[13px] font-bold text-gray-700">Name <span className="text-red-500">*</span></label>
                <input id="profile-name" type="text" required value={name} onChange={(event) => setName(event.target.value)} disabled={isLoading || isSaving} className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors disabled:bg-gray-50" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-mobile" className="text-[13px] font-bold text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                <input id="profile-mobile" type="tel" required value={mobile} onChange={(event) => setMobile(event.target.value)} disabled={isLoading || isSaving} className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors disabled:bg-gray-50" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-email" className="text-[13px] font-bold text-gray-700">Email Address</label>
                <input id="profile-email" type="email" value={email} readOnly disabled className="w-full bg-gray-50 border border-gray-200 text-gray-500 text-sm rounded-xl px-4 py-2.5 outline-none" />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="profile-address" className="text-[13px] font-bold text-gray-700">Address <span className="text-red-500">*</span></label>
                <textarea id="profile-address" rows={2} required value={address} onChange={(event) => setAddress(event.target.value)} disabled={isLoading || isSaving} className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors resize-none disabled:bg-gray-50"></textarea>
              </div>
            </div>
          </div>

          {(error || success) && (
            <p role="status" className={`text-sm font-medium ${error ? 'text-rose-600' : 'text-emerald-600'}`}>
              {error || success}
            </p>
          )}

          {/* Form Actions (Save Changes) */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-4">
            <button type="submit" disabled={isLoading || isSaving} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm shadow-primary-600/20 hover:shadow-md hover:shadow-primary-600/30 disabled:cursor-not-allowed disabled:opacity-60">
              <CheckCircle className="w-4 h-4" /> {isLoading ? 'Loading Profile...' : isSaving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}