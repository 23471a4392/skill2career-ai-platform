// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { StorageService } from '../services/storageService';
import { INITIAL_NOTIFICATIONS, NotificationService } from '../services/notificationService';
import { DEMO_PROFILES } from '../data/demoProfiles';
import { buildTestProfile } from './factories';

describe('StorageService and NotificationService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('recovers gracefully from corrupt JSON in StorageService and strips XSS tags on save', () => {
    localStorage.setItem('skill2career_user_profile_v1', '{invalid-json');
    const fallback = StorageService.loadProfile();
    expect(fallback.id).toBe(DEMO_PROFILES.student.id);

    const malicious = buildTestProfile({
      fullName: '<script>alert(1)</script>Riya Patel',
      bio: 'Aspiring <img src=x onerror=alert(1)> Cloud Engineer',
    });
    StorageService.saveProfile(malicious);
    const loaded = StorageService.loadProfile();
    expect(loaded.fullName).not.toContain('<script>');
    expect(loaded.bio).not.toContain('<img');
  });

  it('resets demo profiles and manages auth session persistence', () => {
    const switcher = StorageService.resetToDemo('switcher');
    expect(switcher.highestQualification).toBe('B.Com');

    StorageService.saveAuthSession({ isAuthenticated: true, email: 'test@s2c.io', role: 'admin' });
    expect(StorageService.getAuthSession().role).toBe('admin');

    StorageService.clearAuthSession();
    expect(StorageService.getAuthSession().email).toBe('student.aarav@example.com');
  });

  it('adds notifications, marks individual items read, and marks all read', () => {
    expect(NotificationService.getNotifications()).toEqual(INITIAL_NOTIFICATIONS);

    const added = NotificationService.addNotification({
      userId: 'u1',
      title: 'Skill Milestone',
      message: 'SQL proficiency reached Intermediate.',
      type: 'milestone',
    });
    expect(added.isRead).toBe(false);

    const afterOneRead = NotificationService.markAsRead(added.id);
    expect(afterOneRead.find(n => n.id === added.id)?.isRead).toBe(true);

    const allRead = NotificationService.markAllAsRead();
    expect(allRead.every(n => n.isRead)).toBe(true);
  });
});
