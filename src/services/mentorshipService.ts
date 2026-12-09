import { LearningLanguage, UserProfile } from '../types';
import { safeJsonParse, sanitizeTextInput } from '../utils/security';

const MENTOR_BOOKINGS_KEY = 'skill2career_mentor_bookings_v1';

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  experienceYears: number;
  domains: string[];
  skills: string[];
  languages: LearningLanguage[];
  rating: number;
  sessionsCompleted: number;
  bio: string;
  availableSlots: string[];
}

export interface MentorBooking {
  bookingId: string;
  mentorId: string;
  mentorName: string;
  slot: string;
  topic: string;
  createdAt: string;
  status: 'Confirmed' | 'Cancelled';
}

export const MENTOR_DIRECTORY: MentorProfile[] = [
  {
    id: 'mentor-ananya',
    name: 'Ananya Deshmukh',
    role: 'Staff Data & Analytics Lead',
    company: 'Flipkart',
    experienceYears: 8,
    domains: ['Data', 'Business & Finance'],
    skills: ['SQL', 'Power BI', 'Python', 'Data Analytics', 'Probability & Statistics'],
    languages: ['English', 'Telugu', 'Hindi'],
    rating: 4.9,
    sessionsCompleted: 214,
    bio: 'Mentors B.Com, B.Sc, and engineering graduates transitioning into analytics and BI leadership roles.',
    availableSlots: ['Tue 7:00 PM IST', 'Thu 8:00 PM IST', 'Sat 11:00 AM IST'],
  },
  {
    id: 'mentor-rohan',
    name: 'Rohan Kulkarni',
    role: 'Principal Frontend Architect',
    company: 'Atlassian',
    experienceYears: 9,
    domains: ['Software Development', 'UI/UX & Design'],
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Next.js'],
    languages: ['English', 'Hindi'],
    rating: 4.8,
    sessionsCompleted: 185,
    bio: 'Specializes in React architecture, frontend system design interviews, and portfolio reviews.',
    availableSlots: ['Mon 8:30 PM IST', 'Wed 7:30 PM IST', 'Sun 10:30 AM IST'],
  },
  {
    id: 'mentor-kavya',
    name: 'Kavya Subramanian',
    role: 'Senior Applied AI Engineer',
    company: 'Microsoft',
    experienceYears: 6,
    domains: ['AI/ML', 'Data'],
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'Artificial Intelligence & Generative AI'],
    languages: ['English', 'Tamil', 'Kannada'],
    rating: 4.9,
    sessionsCompleted: 142,
    bio: 'Guides learners from foundational linear algebra and Python to production LLM & RAG systems.',
    availableSlots: ['Wed 8:00 PM IST', 'Fri 7:00 PM IST', 'Sat 4:00 PM IST'],
  },
  {
    id: 'mentor-siddharth',
    name: 'Siddharth Reddy',
    role: 'Lead Cloud & SRE Manager',
    company: 'Amazon Web Services',
    experienceYears: 10,
    domains: ['Cloud & DevOps', 'Cybersecurity'],
    skills: ['AWS (Amazon Web Services)', 'Docker & Containerization', 'Kubernetes (K8s)', 'Terraform (IaC)', 'Linux & Shell Scripting'],
    languages: ['English', 'Telugu'],
    rating: 4.9,
    sessionsCompleted: 267,
    bio: 'Helps freshers and IT support engineers master cloud architecture, Kubernetes, and automation.',
    availableSlots: ['Tue 8:00 PM IST', 'Fri 8:30 PM IST', 'Sun 5:00 PM IST'],
  },
  {
    id: 'mentor-meera',
    name: 'Meera Nair',
    role: 'Senior Product Manager',
    company: 'Razorpay',
    experienceYears: 7,
    domains: ['Product & Management', 'Business & Finance'],
    skills: ['Product Strategy', 'SQL', 'Communication Skills', 'User Research'],
    languages: ['English', 'Kannada', 'Hindi'],
    rating: 4.7,
    sessionsCompleted: 118,
    bio: 'Coaches aspiring PMs on PRD writing, product sense case studies, and metric-driven roadmapping.',
    availableSlots: ['Thu 7:00 PM IST', 'Sat 2:00 PM IST'],
  },
];

export class MentorshipService {
  public getMentors(filterLanguage?: LearningLanguage, searchQuery?: string): MentorProfile[] {
    return MENTOR_DIRECTORY.filter(m => {
      if (filterLanguage && filterLanguage !== 'All' && !m.languages.includes(filterLanguage)) {
        return false;
      }
      if (searchQuery && searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const match =
          m.name.toLowerCase().includes(q) ||
          m.role.toLowerCase().includes(q) ||
          m.company.toLowerCase().includes(q) ||
          m.skills.some(s => s.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }

  public rankMentorsForProfile(profile: UserProfile): Array<MentorProfile & { compatibilityScore: number }> {
    const userSkillSet = new Set(profile.skills.map(s => s.name.toLowerCase()));

    return MENTOR_DIRECTORY.map(mentor => {
      let score = 50;
      if (mentor.languages.includes(profile.preferredLanguage)) {
        score += 20;
      }
      const overlappingSkills = mentor.skills.filter(s => userSkillSet.has(s.toLowerCase())).length;
      score += Math.min(25, overlappingSkills * 8);
      if (mentor.rating >= 4.9) score += 4;

      return {
        ...mentor,
        compatibilityScore: Math.min(99, score),
      };
    }).sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  }

  public bookSession(mentorId: string, slot: string, topic: string): MentorBooking {
    const mentor = MENTOR_DIRECTORY.find(m => m.id === mentorId) || MENTOR_DIRECTORY[0];
    const booking: MentorBooking = {
      bookingId: `book-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      mentorId: mentor.id,
      mentorName: mentor.name,
      slot: sanitizeTextInput(slot, 60),
      topic: sanitizeTextInput(topic, 200) || 'Career Roadmap & Portfolio Review',
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
    };

    const existing = this.getBookings();
    try {
      localStorage.setItem(MENTOR_BOOKINGS_KEY, JSON.stringify([booking, ...existing]));
    } catch {
      // ignore storage errors
    }
    return booking;
  }

  public cancelBooking(bookingId: string): MentorBooking[] {
    const updated = this.getBookings().map(b =>
      b.bookingId === bookingId ? { ...b, status: 'Cancelled' as const } : b
    );
    try {
      localStorage.setItem(MENTOR_BOOKINGS_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return updated;
  }

  public getBookings(): MentorBooking[] {
    try {
      const raw = localStorage.getItem(MENTOR_BOOKINGS_KEY);
      const parsed = safeJsonParse<MentorBooking[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public clearBookings(): void {
    try {
      localStorage.removeItem(MENTOR_BOOKINGS_KEY);
    } catch {
      // ignore
    }
  }
}

export const mentorshipServiceInstance = new MentorshipService();
