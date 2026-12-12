import { useState, useEffect, useCallback } from 'react';

const PROFILE_STORAGE_KEY = 'gsheets_pvc_student_profile_v1';

export const PRESET_MAJORS = [
  'ช่างก่อสร้าง',
  'ช่างยนต์',
  'ช่างเชื่อมโลหะ',
  'เทคโนโลยียางและพอลิเมอร์',
  'ช่างไฟฟ้า',
  'เทคโนโลยีสารสนเทศ',
];

export const PRESET_CLASS_LEVELS = [
  'ปวช.1',
  'ปวช.2',
  'ปวช.3',
];

const EMPTY_PROFILE = {
  studentId: '',
  fullName: '',
  classLevel: '',
  major: '',
};

function loadProfile() {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const parsed = JSON.parse(raw);
    return { ...EMPTY_PROFILE, ...(parsed || {}) };
  } catch {
    return EMPTY_PROFILE;
  }
}

export function useStudentProfile() {
  const [profile, setProfile] = useState(loadProfile);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  const saveProfile = useCallback((nextProfile) => {
    setProfile({
      studentId: (nextProfile.studentId || '').trim(),
      fullName: (nextProfile.fullName || '').trim(),
      classLevel: (nextProfile.classLevel || '').trim(),
      major: (nextProfile.major || '').trim(),
    });
  }, []);

  const clearProfile = useCallback(() => {
    setProfile(EMPTY_PROFILE);
  }, []);

  const isProfileComplete = Boolean(
    profile.studentId.trim() &&
      profile.fullName.trim() &&
      profile.classLevel.trim() &&
      profile.major.trim()
  );

  return {
    profile,
    isProfileComplete,
    saveProfile,
    clearProfile,
  };
}
