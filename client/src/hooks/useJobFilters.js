import { useEffect, useState } from 'react';
import { request } from '../api/http.js';

export function useJobFilters() {
  const [filters, setFilters] = useState({ titles: [], categories: [], locations: [], types: [] });
  useEffect(() => {
    let active = true;
    request('/jobs/filters')
      .then(data => { if (active) setFilters(data); })
      .catch(() => { if (active) setFilters({ titles: [], categories: [], locations: [], types: [] }); });
    return () => { active = false; };
  }, []);
  return filters;
}
