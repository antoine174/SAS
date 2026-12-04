// src/lib/CompaniesContext.jsx
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { fetchApi } from './api';
import { useAuth } from './AuthContext';
import { COMPANIES, COMPANY_COLOR } from './constants';

const CompaniesContext = createContext(null);
const CACHE_KEY = 'sas_companies_cache_v1';

const FALLBACK_LIST = COMPANIES.map((name) => ({
  _id: `seed-${name}`,
  name,
  color: COMPANY_COLOR[name] || 'slate',
  createdBy: null,
  createdAt: null,
}));

function readCachedCompanies() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return FALLBACK_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed.every((c) => c && typeof c.name === 'string')) {
      return parsed;
    }
  } catch {
    // Ignore corrupt cache
  }
  return FALLBACK_LIST;
}

function writeCachedCompanies(list) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function CompaniesProvider({ children }) {
  const { user } = useAuth();
  const [companies, setCompanies] = useState(readCachedCompanies);
  const [loading, setLoading] = useState(false);

  const refreshCompanies = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchApi('/api/companies');
      if (Array.isArray(data) && data.length > 0) {
        setCompanies(data);
        writeCachedCompanies(data);
      }
      return data;
    } catch {
      // Keep cached/fallback list on network error so UI stays responsive
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    refreshCompanies();
  }, [user, refreshCompanies]);

  const addCompany = useCallback(async (name, color) => {
    const created = await fetchApi('/api/companies', {
      method: 'POST',
      body: JSON.stringify({ name, ...(color ? { color } : {}) }),
    });
    setCompanies((prev) => {
      const exists = prev.some((c) => c.name === created.name);
      const next = exists ? prev.map((c) => (c.name === created.name ? created : c)) : [...prev, created];
      writeCachedCompanies(next);
      return next;
    });
    return created;
  }, []);

  const companyNames = useMemo(
    () => (Array.isArray(companies) ? companies.map((c) => c.name) : COMPANIES),
    [companies]
  );

  const companyColorMap = useMemo(() => {
    const map = { ...COMPANY_COLOR };
    if (Array.isArray(companies)) {
      for (const c of companies) {
        if (c?.name && c?.color) map[c.name] = c.color;
      }
    }
    return map;
  }, [companies]);

  const getCompanyColor = useCallback(
    (name) => companyColorMap[name] || 'slate',
    [companyColorMap]
  );

  const value = useMemo(
    () => ({
      companies,
      companyNames,
      companyColorMap,
      getCompanyColor,
      loading,
      refreshCompanies,
      addCompany,
    }),
    [companies, companyNames, companyColorMap, getCompanyColor, loading, refreshCompanies, addCompany]
  );

  return (
    <CompaniesContext.Provider value={value}>
      {children}
    </CompaniesContext.Provider>
  );
}

export function useCompanies() {
  const ctx = useContext(CompaniesContext);
  if (!ctx) throw new Error('useCompanies must be used within a CompaniesProvider');
  return ctx;
}
