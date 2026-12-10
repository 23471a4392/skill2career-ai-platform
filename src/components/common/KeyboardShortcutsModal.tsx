import React from 'react';
import { Keyboard } from 'lucide-react';
import { Modal } from './Modal';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: 'Ctrl / ⌘ + K', description: 'Open Global Search across careers, skills, mentors & courses' },
  { keys: 'Esc', description: 'Close active search dialog, modal, or navigation menu' },
  { keys: 'Tab / Shift + Tab', description: 'Navigate interactive controls within active focus trap' },
  { keys: 'ArrowLeft / ArrowRight', description: 'Switch between accessible tab panels' },
  { keys: 'Ctrl / ⌘ + P', description: 'Print formatted Career Dossier or Save as PDF' },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ isOpen, onClose }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title="Keyboard Shortcuts & Navigation"
    subtitle="Productivity controls and WCAG 2.1 keyboard accessibility"
    size="md"
  >
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-purple-400 font-semibold pb-1">
        <Keyboard className="w-4 h-4" />
        <span>Platform Quick Keys</span>
      </div>
      {SHORTCUTS.map(item => (
        <div
          key={item.keys}
          className="flex items-center justify-between gap-4 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
        >
          <span className="text-slate-300">{item.description}</span>
          <kbd className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 font-mono text-[11px] font-bold text-slate-100 shrink-0">
            {item.keys}
          </kbd>
        </div>
      ))}
    </div>
  </Modal>
);
