import React, { useState } from 'react';
import { Lock, LogOut, ImagePlus, Trash2, Edit3, Check, X, Eye, FileText, Phone, Mail, MapPin, Search } from 'lucide-react';

const AdminPortal = ({
  isAdminLoggedIn,
  setIsAdminLoggedIn,
  photos,
  setPhotos,
  applications,
  setApplications
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('applications'); // 'applications' | 'photos'

  // Photo form states
  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [photoForm, setPhotoForm] = useState({
    title: '',
    category: 'Academic Care',
    url: '',
    description: ''
  });

  // Application search filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim().toLowerCase() === 'sv_principal' && password === 'Senthilvel@2026') {
      setIsAdminLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  // Photo Management Handlers
  const handleSavePhoto = (e) => {
    e.preventDefault();
    if (!photoForm.title || !photoForm.url) return;

    if (editingPhotoId) {
      setPhotos(photos.map(p => p.id === editingPhotoId ? { ...p, ...photoForm } : p));
      setEditingPhotoId(null);
    } else {
      const newPhoto = {
        id: Date.now(),
        ...photoForm
      };
      setPhotos([newPhoto, ...photos]);
    }

    setPhotoForm({
      title: '',
      category: 'Academic Care',
      url: '',
      description: ''
    });
  };

  const handleStartEditPhoto = (photo) => {
    setEditingPhotoId(photo.id);
    setPhotoForm({
      title: photo.title,
      category: photo.category,
      url: photo.url,
      description: photo.description || ''
    });
  };

  const handleDeletePhoto = (id) => {
    if (window.confirm('Are you sure you want to remove this photo?')) {
      setPhotos(photos.filter(p => p.id !== id));
      if (editingPhotoId === id) {
        setEditingPhotoId(null);
      }
    }
  };

  // Application status update handler
  const handleUpdateStatus = (appId, newStatus) => {
    setApplications(applications.map(app => app.id === appId ? { ...app, status: newStatus } : app));
    if (selectedApp && selectedApp.id === appId) {
      setSelectedApp({ ...selectedApp, status: newStatus });
    }
  };

  const handleDeleteApp = (appId) => {
    if (window.confirm('Delete this application record?')) {
      setApplications(applications.filter(a => a.id !== appId));
      if (selectedApp && selectedApp.id === appId) setSelectedApp(null);
    }
  };

  const filteredApps = applications.filter(app => {
    const q = searchQuery.toLowerCase();
    return (
      app.studentName?.toLowerCase().includes(q) ||
      app.parentName?.toLowerCase().includes(q) ||
      app.phone?.includes(q) ||
      app.gradeApplying?.toLowerCase().includes(q) ||
      app.id?.toLowerCase().includes(q)
    );
  });

  /* ---------------- If Not Logged In ---------------- */
  if (!isAdminLoggedIn) {
    return (
      <div className="py-20 bg-slate-100 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200 max-w-md w-full">
          <div className="w-16 h-16 rounded-2xl bg-blue-900 text-amber-400 flex items-center justify-center mx-auto mb-6 shadow-md">
            <Lock className="w-8 h-8" />
          </div>

          <h2 className="text-2xl font-extrabold text-center text-slate-900 mb-1">
            School Admin Portal
          </h2>
          <p className="text-center text-xs text-slate-500 mb-6">
            Authorized access for Senthilvel Vidyalaya Management
          </p>

          {loginError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl mb-4 text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-all shadow-md text-sm mt-2"
            >
              Sign In to Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ---------------- If Logged In: Full Admin Dashboard ---------------- */
  return (
    <div className="py-10 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Control Bar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Admin Session Active</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 mt-1">
              Senthilvel Vidyalaya Administration
            </h1>
            <p className="text-xs text-slate-500">Pakkudi, Pudukkottai &bull; Classes LKG - 8th</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'applications'
                ? 'bg-blue-900 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Registered Applications ({applications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('photos')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'photos'
                ? 'bg-blue-900 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Manage Photos & Info ({photos.length})</span>
          </button>
        </div>

        {/* TAB 1: Registered Applications View */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            
            {/* Search and stats bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search applicant name, phone, class..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span>Total Applications: <strong>{applications.length}</strong></span>
              </div>
            </div>

            {/* Applications Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Ref ID</th>
                      <th className="py-3.5 px-4">Student</th>
                      <th className="py-3.5 px-4">Class</th>
                      <th className="py-3.5 px-4">Parent / Contact</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredApps.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-blue-900 text-xs">
                          {app.id}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          {app.studentName}
                          <span className="block text-xs font-normal text-slate-500">
                            {app.gender || 'Student'} &bull; {app.dateOfBirth || 'DOB N/A'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold text-amber-700">
                          {app.gradeApplying}
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          <p className="font-medium text-xs sm:text-sm">{app.parentName}</p>
                          <a href={`tel:${app.phone}`} className="text-xs text-blue-600 hover:underline">
                            {app.phone}
                          </a>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={app.status || 'Pending'}
                            onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-full border outline-none ${
                              app.status === 'Accepted'
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                : app.status === 'Reviewed'
                                ? 'bg-blue-100 text-blue-800 border-blue-300'
                                : 'bg-amber-100 text-amber-800 border-amber-300'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Accepted">Accepted</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">
                          {app.submittedAt}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => setSelectedApp(app)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg mr-1"
                            title="View full details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteApp(app.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                            title="Delete application"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredApps.length === 0 && (
                <div className="py-12 text-center text-slate-500 text-sm">
                  No applications match your search query.
                </div>
              )}
            </div>

            {/* Modal for Applicant Detail */}
            {selectedApp && (
              <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in">
                  <div className="flex justify-between items-start pb-4 border-b border-slate-100 mb-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-blue-800">{selectedApp.id}</span>
                      <h3 className="text-2xl font-bold text-slate-900">{selectedApp.studentName}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedApp(null)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-xs text-slate-500 block">Class Applied:</span>
                        <span className="font-bold text-amber-800">{selectedApp.gradeApplying}</span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Gender / DOB:</span>
                        <span className="font-semibold text-slate-800">{selectedApp.gender || '-'} &bull; {selectedApp.dateOfBirth || '-'}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <div>
                        <span className="text-xs text-slate-500 block">Parent / Guardian:</span>
                        <span className="font-semibold text-slate-900">{selectedApp.parentName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-blue-600" />
                        <a href={`tel:${selectedApp.phone}`} className="font-bold text-blue-700 hover:underline">
                          {selectedApp.phone}
                        </a>
                      </div>
                      {selectedApp.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-blue-600" />
                          <span className="text-xs text-slate-700">{selectedApp.email}</span>
                        </div>
                      )}
                      {selectedApp.address && (
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-slate-700">{selectedApp.address}</span>
                        </div>
                      )}
                    </div>

                    {selectedApp.message && (
                      <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                        <span className="text-xs font-bold text-blue-900 block mb-1">Parent Message / Note:</span>
                        <p className="text-xs text-slate-700">{selectedApp.message}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3">
                    <a
                      href={`tel:${selectedApp.phone}`}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Parent
                    </a>
                    <button
                      onClick={() => setSelectedApp(null)}
                      className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: Photo & Information Management */}
        {activeTab === 'photos' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column (Add / Edit Photo) */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                <ImagePlus className="w-5 h-5 text-blue-700" />
                <span>{editingPhotoId ? 'Update Photo Info' : 'Add New Photo to Gallery'}</span>
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Change title, description, category, or photo image link.
              </p>

              <form onSubmit={handleSavePhoto} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Photo Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Science Lab Experiment"
                    value={photoForm.title}
                    onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={photoForm.category}
                    onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="Academic Care">Academic Care</option>
                    <option value="Early Years (LKG & UKG)">Early Years (LKG & UKG)</option>
                    <option value="Reading & Literacy">Reading & Literacy</option>
                    <option value="Physical Fitness">Physical Fitness</option>
                    <option value="Science & Discovery">Science & Discovery</option>
                    <option value="Tradition & Talents">Tradition & Talents</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Photo Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/..."
                    value={photoForm.url}
                    onChange={(e) => setPhotoForm({ ...photoForm, url: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Description / Caption
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Brief description of this photo or event..."
                    value={photoForm.description}
                    onChange={(e) => setPhotoForm({ ...photoForm, description: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                  ></textarea>
                </div>

                {/* Preview Thumbnail */}
                {photoForm.url && (
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">Preview:</label>
                    <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-100 border">
                      <img
                        src={photoForm.url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Invalid+Image+URL'; }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingPhotoId ? 'Update Photo' : 'Add Photo'}</span>
                  </button>

                  {editingPhotoId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPhotoId(null);
                        setPhotoForm({ title: '', category: 'Academic Care', url: '', description: '' });
                      }}
                      className="px-4 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List Column (Existing Photos with Edit/Delete) */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Current School Photos ({photos.length})
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className={`bg-white rounded-2xl overflow-hidden border shadow-sm flex flex-col justify-between ${
                      editingPhotoId === photo.id ? 'ring-2 ring-blue-600 border-blue-600' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-slate-100">
                        <img
                          src={photo.url}
                          alt={photo.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2 left-2 bg-slate-900/80 text-amber-300 text-[10px] px-2 py-0.5 rounded font-bold">
                          {photo.category}
                        </span>
                      </div>
                      <div className="p-3.5">
                        <h4 className="font-bold text-sm text-slate-900 mb-1">{photo.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2">{photo.description}</p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleStartEditPhoto(photo)}
                        className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit Info
                      </button>
                      <button
                        onClick={() => handleDeletePhoto(photo.id)}
                        className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPortal;
