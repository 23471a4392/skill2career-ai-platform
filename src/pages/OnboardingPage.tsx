import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';
import { useProfile } from '../context/UserProfileContext';
import { CareerEngineService } from '../services/careerEngine';
import { safeJsonParse } from '../utils/security';
import { OnboardingProgress } from '../components/onboarding/OnboardingProgress';
import { StepEducation } from '../components/onboarding/StepEducation';
import { StepSkills } from '../components/onboarding/StepSkills';
import { StepProficiency } from '../components/onboarding/StepProficiency';
import { StepInterests } from '../components/onboarding/StepInterests';
import { StepStrengths } from '../components/onboarding/StepStrengths';
import { StepCareerPreferences } from '../components/onboarding/StepCareerPreferences';
import { StepLanguage } from '../components/onboarding/StepLanguage';
import { StepCareerGoal } from '../components/onboarding/StepCareerGoal';
import { StepExperience } from '../components/onboarding/StepExperience';
import { Button } from '../components/common/Button';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

const ONBOARDING_DRAFT_KEY = 's2c_onboarding_draft';

const STEPS = [
  { title: 'Education', subtitle: 'Academic degree & level' },
  { title: 'Skills', subtitle: 'Search & pick skills' },
  { title: 'Proficiency', subtitle: 'Rate your mastery' },
  { title: 'Interests', subtitle: 'Domains you enjoy' },
  { title: 'Strengths', subtitle: 'Natural capabilities' },
  { title: 'Preferences', subtitle: 'Work style & culture' },
  { title: 'Language', subtitle: 'Regional learning hub' },
  { title: 'Career Goal', subtitle: 'Primary objective' },
  { title: 'Experience', subtitle: 'Current level & launch' },
];

export const OnboardingPage: React.FC = () => {
  const { profile, updateProfile } = useProfile();

  const savedDraft = useMemo(() => {
    try {
      const raw = localStorage.getItem(ONBOARDING_DRAFT_KEY);
      if (!raw) return null;
      return safeJsonParse<{ step?: number; formData?: Partial<UserProfile> } | null>(raw, null);
    } catch {
      return null;
    }
  }, []);

  const [currentStep, setCurrentStep] = useState<number>(() => {
    const step = savedDraft?.step;
    return step && step >= 1 && step <= STEPS.length ? step : 1;
  });
  const [formData, setFormData] = useState<Partial<UserProfile>>(() => ({
    highestQualification: profile.highestQualification || 'B.Tech',
    degreeName: profile.degreeName || 'Computer Science & Engineering',
    graduationYear: profile.graduationYear || 2026,
    skills: profile.skills || [],
    interests: profile.interests || ['Data Analytics & Insights', 'Artificial Intelligence & ML'],
    strengths: profile.strengths || ['Analytical & Logical Reasoning'],
    careerPreferences: profile.careerPreferences || ['Remote Work Friendly'],
    preferredLanguage: profile.preferredLanguage || 'Telugu',
    careerGoal: profile.careerGoal || 'Get a job',
    experienceLevel: profile.experienceLevel || 'Student',
    ...(savedDraft?.formData || {}),
  }));

  useEffect(() => {
    try {
      localStorage.setItem(
        ONBOARDING_DRAFT_KEY,
        JSON.stringify({ step: currentStep, formData })
      );
    } catch {
      // Ignore quota issues in private browsing contexts
    }
  }, [currentStep, formData]);

  const topMatchPreview = useMemo(() => {
    const previewProfile: UserProfile = { ...profile, ...formData };
    return CareerEngineService.calculateAllMatches(previewProfile).slice(0, 3);
  }, [profile, formData]);

  const navigate = useNavigate();

  const handleUpdate = (updates: Partial<UserProfile>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleResetDraft = () => {
    try {
      localStorage.removeItem(ONBOARDING_DRAFT_KEY);
    } catch {
      // ignore
    }
    setCurrentStep(1);
    setFormData({
      highestQualification: profile.highestQualification || 'B.Tech',
      degreeName: profile.degreeName || 'Computer Science & Engineering',
      graduationYear: profile.graduationYear || 2026,
      skills: profile.skills || [],
      interests: profile.interests || ['Data Analytics & Insights'],
      strengths: profile.strengths || ['Analytical & Logical Reasoning'],
      careerPreferences: profile.careerPreferences || ['Remote Work Friendly'],
      preferredLanguage: profile.preferredLanguage || 'Telugu',
      careerGoal: profile.careerGoal || 'Get a job',
      experienceLevel: profile.experienceLevel || 'Student',
    });
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Finalize Onboarding
      try {
        localStorage.removeItem(ONBOARDING_DRAFT_KEY);
      } catch {
        // ignore
      }
      updateProfile({
        ...formData,
        onboardingCompleted: true,
        targetCareerId: topMatchPreview[0]?.careerId || profile.targetCareerId,
      });
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Progress header */}
      <OnboardingProgress
        currentStep={currentStep}
        totalSteps={STEPS.length}
        steps={STEPS}
        onStepClick={(step) => setCurrentStep(step)}
      />

      {/* Current Step Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-700/80 shadow-2xl space-y-8">
        {currentStep === 1 && <StepEducation formData={formData} onChange={handleUpdate} />}
        {currentStep === 2 && <StepSkills formData={formData} onChange={handleUpdate} />}
        {currentStep === 3 && <StepProficiency formData={formData} onChange={handleUpdate} />}
        {currentStep === 4 && <StepInterests formData={formData} onChange={handleUpdate} />}
        {currentStep === 5 && <StepStrengths formData={formData} onChange={handleUpdate} />}
        {currentStep === 6 && <StepCareerPreferences formData={formData} onChange={handleUpdate} />}
        {currentStep === 7 && <StepLanguage formData={formData} onChange={handleUpdate} />}
        {currentStep === 8 && <StepCareerGoal formData={formData} onChange={handleUpdate} />}
        {currentStep === 9 && <StepExperience formData={formData} onChange={handleUpdate} />}

        {currentStep === 9 && topMatchPreview.length > 0 && (
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-500/30 space-y-3" aria-label="Top career match preview">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Live Compatibility Preview (Top 3 Matches)
              </span>
              <span className="text-[11px] text-slate-400">Auto-saved draft</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {topMatchPreview.map((match, idx) => (
                <div key={match.careerId} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-bold text-slate-400">#{idx + 1} Fit</span>
                    <span className="text-xs font-black text-emerald-400">{match.matchPercentage}%</span>
                  </div>
                  <p className="text-xs font-bold text-slate-100 truncate">{match.careerTitle}</p>
                  <p className="text-[10px] text-slate-400">Readiness: {match.readinessPercentage}%</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="md"
              onClick={handleBack}
              disabled={currentStep === 1}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Back
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetDraft}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Reset Draft
            </Button>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={handleNext}
            rightIcon={
              currentStep === STEPS.length ? (
                <Sparkles className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )
            }
          >
            {currentStep === STEPS.length ? 'Generate My Career Path' : 'Continue'}
          </Button>
        </div>
      </div>
    </div>
  );
};
