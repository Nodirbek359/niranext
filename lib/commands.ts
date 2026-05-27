// lib/commands.ts
import { webScanner } from './modules/webScanner';
import { getUserProgress } from './commands/quiz/quizEngine';

export const commandMap: { [key: string]: Function } = {
  '/webscan': webScanner,
  '/cybertest': getUserProgress,
  // Kelajakda: '/linkscan': linkScanner, qo'shib ketaverasiz
};