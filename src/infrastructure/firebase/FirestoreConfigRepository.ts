import { doc, onSnapshot } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';
import type { IConfigRepository } from '../../domain/ports/IConfigRepository';
import type { ChrysosConfig } from '../../domain/models/ChrysosConfig';

/**
 * @infrastructure Firestore adapter for IConfigRepository.
 * SRP: single responsibility — listen to Firestore doc & map to domain model.
 * LSP: fully substitutable for any IConfigRepository mock or REST adapter.
 */
export class FirestoreConfigRepository implements IConfigRepository {
  private readonly db: Firestore;
  private readonly collection = 'chrysos_config';
  private readonly docId = 'state';

  constructor(db: Firestore) {
    this.db = db;
  }

  watchConfig(callback: (config: ChrysosConfig) => void): () => void {
    const ref = doc(this.db, this.collection, this.docId);
    return onSnapshot(ref, (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.data() as ChrysosConfig);
      }
    });
  }
}
