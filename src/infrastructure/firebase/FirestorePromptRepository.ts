import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';
import type { IPromptRepository, IncomingPrompt } from '../../domain/ports/IPromptRepository';

/**
 * @infrastructure Firestore adapter for IPromptRepository.
 * SRP: única responsabilidad — escribir en incoming_prompts.
 * Cada doc escrito aquí dispara el trigger de n8n.
 */
export class FirestorePromptRepository implements IPromptRepository {
  private readonly db: Firestore;
  private readonly COLLECTION = 'incoming_prompts';

  constructor(db: Firestore) {
    this.db = db;
  }

  async sendPrompt(prompt: Omit<IncomingPrompt, 'timestamp' | 'status'>): Promise<string> {
    const ref = await addDoc(collection(this.db, this.COLLECTION), {
      text:      prompt.text,
      timestamp: serverTimestamp(),
      status:    'pending',
    });
    return ref.id;
  }
}
