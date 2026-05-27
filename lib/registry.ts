import { webScanner } from './commands/webScanner';
import { getUserProgress} from './commands/quiz/quizEngine';

export const commands: Record<string, Function> = {
  '/webscan': webScanner,
  '/cyber':getUserProgress,
  // Kelajakda yangi funksiya qo'shsangiz:
  // '/newfeature': newFeatureFunction, 
};