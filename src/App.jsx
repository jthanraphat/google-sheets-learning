import { useState, useCallback } from 'react';
import Layout from './components/Layout';
import StudentProfileModal from './components/StudentProfileModal';
import HomePage from './pages/HomePage';
import Unit1Page from './pages/Unit1Page';
import Unit2Page from './pages/Unit2Page';
import Unit3Page from './pages/Unit3Page';
import Unit4Page from './pages/Unit4Page';
import Unit5Page from './pages/Unit5Page';
import Unit6Page from './pages/Unit6Page';
import Unit7Page from './pages/Unit7Page';
import PostTestPage from './pages/PostTestPage';
import { useProgress } from './hooks/useProgress';
import { useStudentProfile } from './hooks/useStudentProfile';

const POST_TEST_STORAGE_KEY = 'gsheets_pvc_posttest_v1';

function loadInitialPostTestSummary() {
  try {
    const raw = window.localStorage.getItem(POST_TEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const { profile, isProfileComplete, saveProfile } = useStudentProfile();

  const [activePage, setActivePage] = useState('home');
  const [profileModalOpen, setProfileModalOpen] = useState(() => !isProfileComplete);
  const [profileModalNotice, setProfileModalNotice] = useState('');
  const [pendingSubmitAfterProfile, setPendingSubmitAfterProfile] = useState(false);
  const [postTestSummary, setPostTestSummary] = useState(loadInitialPostTestSummary);

  const {
    progress,
    completeMission,
    resetUnitProgress,
    resetAllProgress,
    stats,
  } = useProgress();

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProfileModal = () => {
    setProfileModalNotice('');
    setPendingSubmitAfterProfile(false);
    setProfileModalOpen(true);
  };

  const handleRequireProfileForSubmit = () => {
    setProfileModalNotice(
      'กรุณายืนยันรหัสนักศึกษา (11 หลัก) ก่อน ระบบจะส่งผลการเรียนเข้า Google Sheets ของครูผู้สอนให้ทันทีหลังจากกดยืนยันครับ'
    );
    setPendingSubmitAfterProfile(true);
    setProfileModalOpen(true);
  };

  const handleSaveProfile = (nextProfile) => {
    saveProfile(nextProfile);
    setProfileModalOpen(false);
    setProfileModalNotice('');
  };

  const handleCloseProfileModal = () => {
    setProfileModalOpen(false);
    setProfileModalNotice('');
    setPendingSubmitAfterProfile(false);
  };

  const handleClearPendingSubmit = useCallback(() => {
    setPendingSubmitAfterProfile(false);
  }, []);

  const handleResetAll = () => {
    resetAllProgress();
    try {
      window.localStorage.removeItem(POST_TEST_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setPostTestSummary(null);
  };

  return (
    <>
      <Layout
        activePage={activePage}
        onNavigate={handleNavigate}
        stats={stats}
        profile={profile}
        isProfileComplete={isProfileComplete}
        onOpenProfileModal={handleOpenProfileModal}
        postTestSummary={postTestSummary}
        onResetAll={handleResetAll}
      >
        {activePage === 'home' && (
          <HomePage
            stats={stats}
            postTestSummary={postTestSummary}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit1' && (
          <Unit1Page
            unitProgress={progress.unit1}
            allDone={stats.units.unit1.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit2' && (
          <Unit2Page
            unitProgress={progress.unit2}
            allDone={stats.units.unit2.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit3' && (
          <Unit3Page
            unitProgress={progress.unit3}
            allDone={stats.units.unit3.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit4' && (
          <Unit4Page
            unitProgress={progress.unit4}
            allDone={stats.units.unit4.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit5' && (
          <Unit5Page
            unitProgress={progress.unit5}
            allDone={stats.units.unit5.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit6' && (
          <Unit6Page
            unitProgress={progress.unit6}
            allDone={stats.units.unit6.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'unit7' && (
          <Unit7Page
            unitProgress={progress.unit7}
            allDone={stats.units.unit7.done}
            onCompleteMission={completeMission}
            onResetProgress={resetUnitProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'posttest' && (
          <PostTestPage
            profile={profile}
            isProfileComplete={isProfileComplete}
            stats={stats}
            pendingSubmitAfterProfile={pendingSubmitAfterProfile}
            onClearPendingSubmit={handleClearPendingSubmit}
            onRequireProfileForSubmit={handleRequireProfileForSubmit}
            onPostTestSaved={setPostTestSummary}
          />
        )}
      </Layout>

      <StudentProfileModal
        isOpen={profileModalOpen}
        initialProfile={profile}
        noticeMessage={profileModalNotice}
        submitButtonLabel={
          pendingSubmitAfterProfile ? 'ยืนยันข้อมูลและส่งผลการเรียนเลย' : ''
        }
        onSave={handleSaveProfile}
        onClose={handleCloseProfileModal}
      />
    </>
  );
}
