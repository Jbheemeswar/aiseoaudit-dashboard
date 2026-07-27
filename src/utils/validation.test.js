import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { isValidUrl, isValidApiKey, isValidCrawlDepth } from '../utils/validation';

describe('Validation Utils', () => {
  describe('isValidUrl', () => {
    it('should accept valid https URLs', () => {
      expect(isValidUrl('https://api.example.com')).toBe(true);
      expect(isValidUrl('https://example.com/path')).toBe(true);
      expect(isValidUrl('https://example.com:8080')).toBe(true);
    });

    it('should accept valid http URLs', () => {
      expect(isValidUrl('http://api.example.com')).toBe(true);
      expect(isValidUrl('http://localhost:3000')).toBe(true);
    });

    it('should reject invalid URLs', () => {
      expect(isValidUrl('example.com')).toBe(false);
      expect(isValidUrl('ftp://example.com')).toBe(false);
      expect(isValidUrl('not a url')).toBe(false);
      expect(isValidUrl('')).toBe(false);
      expect(isValidUrl(null)).toBe(false);
      expect(isValidUrl(undefined)).toBe(false);
    });

    it('should reject URLs with wrong protocols', () => {
      expect(isValidUrl('ftp://example.com')).toBe(false);
      expect(isValidUrl('file:///path')).toBe(false);
    });
  });

  describe('isValidApiKey', () => {
    it('should accept non-empty API keys', () => {
      expect(isValidApiKey('sk-1234567890')).toBe(true);
      expect(isValidApiKey('a')).toBe(true);
    });

    it('should reject empty API keys', () => {
      expect(isValidApiKey('')).toBe(false);
      expect(isValidApiKey('   ')).toBe(false);
      expect(isValidApiKey(null)).toBe(false);
      expect(isValidApiKey(undefined)).toBe(false);
    });
  });

  describe('isValidCrawlDepth', () => {
    it('should accept values from 1 to 10', () => {
      expect(isValidCrawlDepth(1)).toBe(true);
      expect(isValidCrawlDepth(5)).toBe(true);
      expect(isValidCrawlDepth(10)).toBe(true);
    });

    it('should reject values below 1', () => {
      expect(isValidCrawlDepth(0)).toBe(false);
      expect(isValidCrawlDepth(-1)).toBe(false);
    });

    it('should reject values above 10', () => {
      expect(isValidCrawlDepth(11)).toBe(false);
      expect(isValidCrawlDepth(100)).toBe(false);
    });

    it('should reject non-integer values', () => {
      expect(isValidCrawlDepth(5.5)).toBe(false);
      expect(isValidCrawlDepth('5')).toBe(false);
    });

    it('should reject non-numeric values', () => {
      expect(isValidCrawlDepth(null)).toBe(false);
      expect(isValidCrawlDepth(undefined)).toBe(false);
      expect(isValidCrawlDepth('abc')).toBe(false);
    });
  });
});
