import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'gsheets_pvc_progress_v1';

const DEFAULT_PROGRESS = {
  unit1: {
    renameFile: false,
    resizeColumn: false,
    hideRow: false,
  },
  unit2: {
    autoFill: false,
    sortAZ: false,
    filterOver100: false,
  },
  unit3: {
    sumFormula: false,
    averageFormula: false,
    maxFormula: false,
  },
  unit4: {
    mergeHeader: false,
    currencyFormat: false,
    conditionalFormat: false,
  },
  unit5: {
    insertChart: false,
    switchToPie: false,
    editChartTitle: false,
  },
  unit6: {
    ifFormula: false,
    countIfFormula: false,
    vlookupFormula: false,
  },
  unit7: {
    shareAccess: false,
    addComment: false,
    exportFile: false,
  },
};

const UNIT_KEYS = ['unit1', 'unit2', 'unit3', 'unit4', 'unit5', 'unit6', 'unit7'];

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    const merged = {};
    for (const key of UNIT_KEYS) {
      merged[key] = { ...DEFAULT_PROGRESS[key], ...(parsed?.[key] || {}) };
    }
    return merged;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [progress]);

  const completeMission = useCallback((unitKey, missionKey) => {
    setProgress((prev) => {
      if (prev[unitKey]?.[missionKey]) return prev;
      return {
        ...prev,
        [unitKey]: {
          ...prev[unitKey],
          [missionKey]: true,
        },
      };
    });
  }, []);

  const resetUnitProgress = useCallback((unitKey) => {
    setProgress((prev) => ({
      ...prev,
      [unitKey]: { ...DEFAULT_PROGRESS[unitKey] },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const unitStats = {};
  let totalMissions = 0;
  let completedMissions = 0;
  let completedUnits = 0;

  for (const key of UNIT_KEYS) {
    const values = Object.values(progress[key]);
    const count = values.filter(Boolean).length;
    const total = values.length;
    const done = count === total;
    unitStats[key] = { count, total, done };
    totalMissions += total;
    completedMissions += count;
    if (done) completedUnits += 1;
  }

  const overallPercent = Math.round((completedMissions / totalMissions) * 100);

  return {
    progress,
    completeMission,
    resetUnitProgress,
    resetAllProgress,
    stats: {
      units: unitStats,
      // Backwards-compatible aliases
      unit1Count: unitStats.unit1.count,
      unit1Total: unitStats.unit1.total,
      unit1Done: unitStats.unit1.done,
      unit2Count: unitStats.unit2.count,
      unit2Total: unitStats.unit2.total,
      unit2Done: unitStats.unit2.done,
      completedMissions,
      totalMissions,
      overallPercent,
      completedUnits,
      availableUnits: UNIT_KEYS.length,
    },
  };
}
