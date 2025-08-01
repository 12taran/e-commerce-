import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');

    // Simulate API call
    setTimeout(() => {
      setSuccess('Profile updated successfully!');
      setLoading(false);
      setTimeout(() => setSuccess(''), 3000);
    }, 1000);
  };

  const TabButton = ({ id, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`px-6 py-3 font-body font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-royal-primary text-white'
          : 'text-text-secondary hover:text-royal-primary hover:bg-light-secondary'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-light-secondary py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">
              {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <h1 className="font-display text-4xl font-bold text-text-primary mb-2">
            {user?.name || 'User Profile'}
          </h1>
          <p className="font-body text-text-secondary text-lg">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          <TabButton
            id="profile"
            label="Profile Info"
            isActive={activeTab === 'profile'}
            onClick={setActiveTab}
          />
          <TabButton
            id="security"
            label="Security"
            isActive={activeTab === 'security'}
            onClick={setActiveTab}
          />
          <TabButton
            id="preferences"
            label="Preferences"
            isActive={activeTab === 'preferences'}
            onClick={setActiveTab}
          />
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="card-royal p-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6">
              Profile Information
            </h2>

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-body text-green-700">{success}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleInputChange}
                    className="input-royal"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    className="input-royal"
                    placeholder="your@email.com"
                    disabled
                  />
                  <p className="font-body text-text-muted text-sm mt-1">
                    Email cannot be changed
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-body text-text-primary font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleInputChange}
                  className="input-royal"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block font-body text-text-primary font-medium mb-2">
                  Address
                </label>
                <textarea
                  name="address"
                  value={profileData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className="input-royal resize-none"
                  placeholder="Your address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={profileData.city}
                    onChange={handleInputChange}
                    className="input-royal"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={profileData.state}
                    onChange={handleInputChange}
                    className="input-royal"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={profileData.pincode}
                    onChange={handleInputChange}
                    className="input-royal"
                    placeholder="123456"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`btn-royal ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="card-royal p-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6">
              Security Settings
            </h2>

            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-body text-lg font-semibold text-text-primary mb-2">
                  Change Password
                </h3>
                <p className="font-body text-text-secondary mb-4">
                  Update your password to keep your account secure
                </p>
                <button className="btn-royal-outline">
                  Change Password
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-body text-lg font-semibold text-text-primary mb-2">
                  Two-Factor Authentication
                </h3>
                <p className="font-body text-text-secondary mb-4">
                  Add an extra layer of security to your account
                </p>
                <button className="btn-royal-outline">
                  Enable 2FA
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-body text-lg font-semibold text-text-primary mb-2">
                  Login Sessions
                </h3>
                <p className="font-body text-text-secondary mb-4">
                  Manage your active login sessions
                </p>
                <button className="btn-royal-outline">
                  View Sessions
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="card-royal p-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6">
              Preferences
            </h2>

            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-body text-lg font-semibold text-text-primary mb-2">
                  Email Notifications
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" defaultChecked />
                    <span className="font-body text-text-secondary">Order updates</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" defaultChecked />
                    <span className="font-body text-text-secondary">New product announcements</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="font-body text-text-secondary">Marketing emails</span>
                  </label>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-body text-lg font-semibold text-text-primary mb-2">
                  Privacy Settings
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" defaultChecked />
                    <span className="font-body text-text-secondary">Make profile public</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="font-body text-text-secondary">Allow data collection for analytics</span>
                  </label>
                </div>
              </div>

              <button className="btn-royal">
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
