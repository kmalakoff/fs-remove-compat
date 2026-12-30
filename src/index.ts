/**
 * fs-remove-compat
 *
 * Cross-platform file removal utilities with Node.js 0.8+ compatibility.
 *
 * Exports:
 * - rm, rmSync: Strict ponyfills matching Node.js fs.rm/fs.rmSync API
 * - safeRm, safeRmSync: Enhanced variants with Windows-friendly defaults
 */

// Strict ponyfills (match Node.js fs.rm behavior)
export { default as rm } from './rm.ts';
export { default as rmSync } from './rm-sync.ts';

// Enhanced variants (Windows-friendly defaults)
export { default as safeRm } from './safe-rm.ts';
export { default as safeRmSync } from './safe-rm-sync.ts';

// Types
export type { RmCallback, RmOptions, RmPath } from './types.ts';
