import type { ChrysosConfig } from '../models/ChrysosConfig';

/**
 * @port IConfigRepository — DIP boundary.
 * Any backend (Firestore, REST, mock) must implement this contract.
 * Guarantees LSP: all implementations are substitutable.
 *
 * @returns Unsubscribe function to clean up the listener.
 */
export interface IConfigRepository {
  watchConfig(callback: (config: ChrysosConfig) => void): () => void;
}
