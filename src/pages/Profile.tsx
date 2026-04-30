import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Camera,
  ChevronRight,
  Eye,
  Flame,
  LogOut,
  PencilLine,
  ThumbsUp,
  TriangleAlert,
  Trash2,
} from 'lucide-react';
import { getStats } from '../utils/scheduler';
import { addDays, isAfter, isBefore, startOfDay, subDays } from 'date-fns';

const Profile = () => {
  const { user, tasks, setUser } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [draftName, setDraftName] = useState(user.name);
  const [draftDepartment, setDraftDepartment] = useState(user.department);
  const [draftEmail, setDraftEmail] = useState('');

  useEffect(() => {
    const storedEmail = localStorage.getItem('mit-profile-email');
    const storedImage = localStorage.getItem('mit-profile-image');
    const defaultEmail = `${user.name.toLowerCase().replace(/\s+/g, '')}@mit.edu.et`;

    setEmail(storedEmail ?? defaultEmail);
    setDraftEmail(storedEmail ?? defaultEmail);
    setProfileImage(storedImage);
  }, [user.name]);

  useEffect(() => {
    setDraftName(user.name);
    setDraftDepartment(user.department);
  }, [user.name, user.department]);

  const stats = getStats(tasks);
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const pendingNext7Days = useMemo(() => {
    const now = startOfDay(new Date());
    const sevenDays = addDays(now, 7);

    return tasks.filter((task) => {
      if (task.completed) return false;
      const dueDate = new Date(task.deadline);
      return (isAfter(dueDate, now) || dueDate.getTime() === now.getTime()) &&
        (isBefore(dueDate, sevenDays) || dueDate.getTime() === sevenDays.getTime());
    }).length;
  }, [tasks]);

  const completedLast7Days = useMemo(() => {
    const sevenDaysAgo = subDays(new Date(), 7);
    return tasks.filter((task) => task.completed && isAfter(new Date(task.createdAt), sevenDaysAgo)).length;
  }, [tasks]);

  const streak = Math.min(completedLast7Days, 7);

  const handlePickProfilePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleProfilePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = reader.result as string;
      setProfileImage(imageData);
      localStorage.setItem('mit-profile-image', imageData);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    const safeName = draftName.trim();
    const safeDepartment = draftDepartment.trim();
    const safeEmail = draftEmail.trim();

    if (!safeName || !safeDepartment || !safeEmail) {
      window.alert('Please fill in your name, department, and email before saving.');
      return;
    }

    setUser({
      ...user,
      name: safeName,
      department: safeDepartment,
    });
    setEmail(safeEmail);
    localStorage.setItem('mit-profile-email', safeEmail);
    setIsEditing(false);
  };

  const handleLogout = () => {
    window.alert('Logged out successfully. Integrate with Firebase/Auth in production.');
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this account profile data?');
    if (!confirmDelete) return;

    localStorage.removeItem('mit-profile-email');
    localStorage.removeItem('mit-profile-image');
    setProfileImage(null);
    setEmail('student@mit.edu.et');
    window.alert('Account data removed on this device.');
  };

  return (
    <div className="pb-24 -mx-4 -mt-4 px-4 pt-4 min-h-[calc(100vh-130px)] bg-gradient-to-b from-sky-100 via-slate-50 to-slate-100">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleProfilePhotoChange}
      />

      <div className="flex items-center justify-between mb-8 px-1">
        <h1 className="text-3xl font-bold text-slate-800">Profile</h1>
        <button
          onClick={() => setIsEditing((prev) => !prev)}
          className="h-12 w-12 rounded-full border border-sky-200 bg-white/90 shadow-sm flex items-center justify-center text-sky-600"
          aria-label="Edit profile"
        >
          <PencilLine className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-col items-center text-center mb-8">
        <button
          onClick={handlePickProfilePhoto}
          className="h-36 w-36 rounded-full border-2 border-dashed border-sky-400 bg-white/70 overflow-hidden flex items-center justify-center text-sky-700"
        >
          {profileImage ? (
            <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Camera className="h-7 w-7" />
              <span className="text-xs font-semibold">Profile Picture</span>
            </div>
          )}
        </button>
        <h2 className="text-4xl font-semibold text-slate-900 mt-5">{user.name}</h2>
        <p className="text-lg text-slate-600">{email}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-white to-yellow-100 p-4 border border-amber-100">
          <div className="flex items-center gap-2 text-xl font-semibold text-slate-800">
            <Eye className="h-5 w-5 text-slate-700" /> Pending Tasks
          </div>
          <div className="text-5xl text-amber-500 font-bold mt-2">{pendingNext7Days}</div>
          <div className="text-slate-600 text-sm mt-1">Next 7 Days</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-rose-50 via-white to-pink-100 p-4 border border-rose-100">
          <div className="flex items-center gap-2 text-xl font-semibold text-slate-800">
            <TriangleAlert className="h-5 w-5 text-slate-700" /> Overdue Tasks
          </div>
          <div className="text-5xl text-pink-500 font-bold mt-2">{stats.overdue}</div>
          <div className="text-slate-600 text-sm mt-1">Total</div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-teal-100 p-4 border border-emerald-100">
          <div className="flex items-center gap-2 text-xl font-semibold text-slate-800">
            <ThumbsUp className="h-5 w-5 text-slate-700" /> Tasks Completed
          </div>
          <div className="text-5xl text-emerald-500 font-bold mt-2">{completedLast7Days}</div>
          <div className="text-slate-600 text-sm mt-1">Last 7 Days</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-violet-50 via-white to-fuchsia-100 p-4 border border-violet-100">
          <div className="flex items-center gap-2 text-xl font-semibold text-slate-800">
            <Flame className="h-5 w-5 text-slate-700" /> Your Streak
          </div>
          <div className="text-5xl text-violet-500 font-bold mt-2">{streak}</div>
          <div className="text-slate-600 text-sm mt-1">Day streak</div>
        </div>
      </div>

      {isEditing && (
        <div className="mb-6 rounded-2xl bg-white p-4 border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-3">Edit Profile</h3>
          <div className="space-y-3">
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              value={draftDepartment}
              onChange={(e) => setDraftDepartment(e.target.value)}
              placeholder="Department"
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
            <button
              onClick={handleSaveProfile}
              className="w-full rounded-xl bg-sky-600 text-white py-2.5 font-semibold"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm mb-4">
        <button
          onClick={() => setIsEditing(true)}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50"
        >
          <span className="font-medium text-slate-800">Edit Profile</span>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </button>
        <button
          onClick={handlePickProfilePhoto}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50"
        >
          <span className="font-medium text-slate-800">Profile Picture</span>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50"
        >
          <span className="font-medium text-slate-800 flex items-center gap-2"><LogOut className="h-4 w-4" />Log out</span>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </button>
      </div>

      <button
        onClick={handleDeleteAccount}
        className="w-full py-3 text-rose-500 text-2xl font-medium flex items-center justify-center gap-2"
      >
        <Trash2 className="h-5 w-5" /> Delete Account
      </button>

      <div className="text-center text-slate-600 font-semibold mt-2">v1.0.0 (MIT-G2)</div>
      <div className="text-center text-xs text-slate-500 mt-1">Completion rate: {completionRate}% | Total tasks: {stats.total}</div>
    </div>
  );
};

export default Profile;
