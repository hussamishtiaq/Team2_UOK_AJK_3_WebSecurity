import { useEffect, useState } from 'react';
import { api } from './api.js';

export function useData(path) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let current = true;
    setState({ loading: true });
    api(path)
      .then((data) => current && setState({ data }))
      .catch((error) => current && setState({ error }));
    return () => { current = false; };
  }, [path]);
  return state;
}
