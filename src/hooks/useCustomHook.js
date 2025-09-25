// Example custom hook
import { useState } from 'react';

export function useCustomHook() {
  const [value, setValue] = useState(null);
  return [value, setValue];
}
