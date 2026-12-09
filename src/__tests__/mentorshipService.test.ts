// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { MentorshipService } from '../services/mentorshipService';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('MentorshipService', () => {
  const service = new MentorshipService();

  beforeEach(() => {
    service.clearBookings();
  });

  it('filters mentors by regional language and ranks them against user skills', () => {
    const teluguMentors = service.getMentors('Telugu');
    expect(teluguMentors.length).toBeGreaterThanOrEqual(2);
    expect(teluguMentors.every(m => m.languages.includes('Telugu'))).toBe(true);

    const ranked = service.rankMentorsForProfile(DEMO_PROFILES.student);
    expect(ranked[0].compatibilityScore).toBeGreaterThanOrEqual(ranked[1].compatibilityScore);
  });

  it('persists and cancels 1:1 mentorship bookings safely', () => {
    const booking = service.bookSession('mentor-ananya', 'Sat 11:00 AM IST', '<script>SQL</script> Mock Review');
    expect(booking.status).toBe('Confirmed');
    expect(booking.topic).not.toContain('<script>');

    const list = service.getBookings();
    expect(list).toHaveLength(1);

    const cancelled = service.cancelBooking(booking.bookingId);
    expect(cancelled[0].status).toBe('Cancelled');
  });
});
