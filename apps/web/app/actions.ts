'use server';

import { calculateSaju } from '@saju-app/engine';
import type { BirthDateTime } from '@saju-app/shared-types';

export async function calculateSajuAction(birth: BirthDateTime) {
  try {
    const result = calculateSaju(birth);
    return { success: true, result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '알 수 없는 오류',
    };
  }
}
