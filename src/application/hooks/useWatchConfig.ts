import { useEffect, useState } from 'react';
import type { IConfigRepository } from '../../domain/ports/IConfigRepository';
import type { ChrysosConfig } from '../../domain/models/ChrysosConfig';

/**
 * @application Custom hook that manages the config subscription lifecycle.
 * SRP: single responsibility — subscribe on mount, unsubscribe on unmount.
 * Accepts IConfigRepository (DIP): testable with any mock implementation.
 */
export function useWatchConfig(repo: IConfigRepository): ChrysosConfig | null {
  const [config, setConfig] = useState<ChrysosConfig | null>(null);

  useEffect(() => {
    const unsubscribe = repo.watchConfig(setConfig);
    return unsubscribe;
  }, [repo]);

  return config;
}
