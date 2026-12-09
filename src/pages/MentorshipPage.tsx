import React, { useState, useMemo } from 'react';
import { Users, Star, CalendarCheck, XCircle, Globe } from 'lucide-react';
import { useProfile } from '../context/UserProfileContext';
import { LearningLanguage } from '../types';
import { MentorshipService, MentorProfile, MentorBooking } from '../services/mentorshipService';
import { LANGUAGE_OPTIONS } from '../data/resources';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const mentorshipService = new MentorshipService();

export const MentorshipPage: React.FC = () => {
  const { profile } = useProfile();
  const [selectedLang, setSelectedLang] = useState<LearningLanguage>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookings, setBookings] = useState<MentorBooking[]>(() => mentorshipService.getBookings());
  const [activeMentor, setActiveMentor] = useState<MentorProfile | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [topicInput, setTopicInput] = useState<string>('Career Roadmap & Resume Review');

  const rankedMentors = useMemo(() => {
    const ranked = mentorshipService.rankMentorsForProfile(profile);
    return ranked.filter(m => {
      if (selectedLang !== 'All' && !m.languages.includes(selectedLang)) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          m.name.toLowerCase().includes(q) ||
          m.company.toLowerCase().includes(q) ||
          m.skills.some(s => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [profile, selectedLang, searchQuery]);

  const handleOpenBooking = (mentor: MentorProfile) => {
    setActiveMentor(mentor);
    setSelectedSlot(mentor.availableSlots[0] || 'Sat 11:00 AM IST');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMentor) return;
    mentorshipService.bookSession(activeMentor.id, selectedSlot, topicInput);
    setBookings(mentorshipService.getBookings());
    setActiveMentor(null);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(mentorshipService.cancelBooking(bookingId));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Practice' }, { label: 'Industry Mentors' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <Users className="w-4 h-4" />
            <span>1:1 Career Mentorship</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Connect With Industry Mentors
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Book targeted portfolio reviews and mock interviews in your preferred language ({profile.preferredLanguage} & English).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search skills or company..."
            aria-label="Search mentors"
            className="px-3 py-2 rounded-xl text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300"
          />
          <select
            aria-label="Filter mentors by language"
            value={selectedLang}
            onChange={e => setSelectedLang(e.target.value as LearningLanguage)}
            className="px-3 py-2 rounded-xl text-xs font-semibold dark:bg-slate-950 bg-slate-50 border dark:border-slate-700 border-slate-300"
          >
            <option value="All">All Languages</option>
            {LANGUAGE_OPTIONS.filter(l => l.value !== 'All').map(lang => (
              <option key={lang.value} value={lang.value}>{lang.value}</option>
            ))}
          </select>
        </div>
      </div>

      {bookings.length > 0 && (
        <div className="p-5 rounded-2xl dark:bg-slate-900 bg-white border dark:border-emerald-500/30 border-emerald-200 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-emerald-500" />
            Your Scheduled Sessions ({bookings.filter(b => b.status === 'Confirmed').length} Active)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookings.map(b => (
              <div
                key={b.bookingId}
                className="p-3.5 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{b.mentorName} — {b.slot}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{b.topic}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={b.status === 'Confirmed' ? 'emerald' : 'slate'} size="sm">{b.status}</Badge>
                  {b.status === 'Confirmed' && (
                    <button
                      type="button"
                      onClick={() => handleCancelBooking(b.bookingId)}
                      aria-label={`Cancel booking with ${b.mentorName}`}
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {rankedMentors.map(mentor => (
          <div
            key={mentor.id}
            className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">{mentor.name}</h2>
                  <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                    {mentor.role} @ {mentor.company}
                  </p>
                </div>
                <Badge variant="purple" size="sm">{mentor.compatibilityScore}% Match</Badge>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {mentor.rating} ({mentor.sessionsCompleted})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> {mentor.languages.join(', ')}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{mentor.bio}</p>

              <div className="flex flex-wrap gap-1.5">
                {mentor.skills.slice(0, 4).map(s => (
                  <Badge key={s} variant="slate" size="sm">{s}</Badge>
                ))}
              </div>
            </div>

            <Button variant="primary" size="sm" className="w-full" onClick={() => handleOpenBooking(mentor)}>
              Book 1:1 Session
            </Button>
          </div>
        ))}
      </div>

      <Modal
        isOpen={Boolean(activeMentor)}
        onClose={() => setActiveMentor(null)}
        title={activeMentor ? `Book Session with ${activeMentor.name}` : 'Book Session'}
        subtitle={activeMentor ? `${activeMentor.role} at ${activeMentor.company}` : undefined}
      >
        {activeMentor && (
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="mentor-slot" className="text-xs font-bold text-slate-200 block">
                Select Available Time Slot
              </label>
              <select
                id="mentor-slot"
                value={selectedSlot}
                onChange={e => setSelectedSlot(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-700 text-slate-100"
              >
                {activeMentor.availableSlots.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mentor-topic" className="text-xs font-bold text-slate-200 block">
                Agenda / Focus Topic
              </label>
              <input
                id="mentor-topic"
                type="text"
                value={topicInput}
                onChange={e => setTopicInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-700 text-slate-100"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setActiveMentor(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Confirm Booking
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
