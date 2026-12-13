import { useState, useEffect, useCallback } from 'react';

const PROFILE_STORAGE_KEY = 'gsheets_pvc_student_profile_v1';

export const PRESET_DEPARTMENTS = [
  'ช่างเชื่อมโลหะ',
  'ช่างก่อสร้าง',
  'ช่างยนต์',
  'เทคโนโลยียาง',
  'ช่างไฟฟ้า',
  'เทคโนโลยีสารสนเทศ',
];

// Keep alias for compatibility
export const PRESET_MAJORS = PRESET_DEPARTMENTS;

export const PRESET_CLASS_LEVELS = ['ปวช.1', 'ปวช.2', 'ปวช.3'];

const EMPTY_PROFILE = {
  studentId: '',
  fullName: '',
  classLevel: '',
  department: '',
  major: '',
  registrationMode: '', // 'auto' | 'manual'
};

function loadProfile() {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return EMPTY_PROFILE;
    const parsed = JSON.parse(raw);
    const dept = (parsed?.department || parsed?.major || '').trim();
    return {
      ...EMPTY_PROFILE,
      ...(parsed || {}),
      department: dept,
      major: dept,
    };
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
    const dept = (nextProfile.department || nextProfile.major || '').trim();
    setProfile({
      studentId: (nextProfile.studentId || '').trim(),
      fullName: (nextProfile.fullName || '').trim(),
      classLevel: (nextProfile.classLevel || 'ปวช.1').trim(),
      department: dept,
      major: dept,
      registrationMode: nextProfile.registrationMode || 'auto',
    });
  }, []);

  const clearProfile = useCallback(() => {
    setProfile(EMPTY_PROFILE);
  }, []);

  const deptValue = (profile.department || profile.major || '').trim();
  const isProfileComplete = Boolean(
    profile.studentId.trim() && profile.fullName.trim() && deptValue
  );

  return {
    profile,
    isProfileComplete,
    saveProfile,
    clearProfile,
  };
}
