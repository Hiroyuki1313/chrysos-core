/**
 * @domain Port — IPromptRepository
 * DIP: ChatMode depende de esta abstracción, nunca de Firestore directamente.
 * LSP: sustituible por MockPromptRepository en tests.
 */

export interface IncomingPrompt {
  text: string;
  timestamp: Date;
  status: 'pending' | 'processing' | 'done';
}

export interface IPromptRepository {
  sendPrompt(prompt: Omit<IncomingPrompt, 'timestamp' | 'status'>): Promise<string>;
}
