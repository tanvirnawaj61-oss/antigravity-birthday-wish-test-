import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  CHAPTER_REGISTRY,
  INITIAL_CHAPTER_ID,
  getChapterById,
  getChapterIndex,
  getNextChapter,
  getPreviousChapter,
} from './chapterRegistry';
import type {
  ChapterDefinition,
  ChapterId,
  TransitionDirection,
} from './types';
import { siteConfig } from '../data/siteConfig';

interface ExperienceContextValue {
  chapters: readonly ChapterDefinition[];
  currentChapter: ChapterDefinition;
  nextChapter: ChapterDefinition | null;
  previousChapter: ChapterDefinition | null;
  visitedChapterIds: ChapterId[];
  progressPercent: number;
  isTransitioning: boolean;
  transitionDirection: TransitionDirection;
  audioEnabled: boolean;
  audioAvailable: boolean;
  prefersReducedMotion: boolean;
  goToChapter: (targetId: ChapterId) => void;
  goNext: () => void;
  goPrevious: () => void;
  toggleAudio: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const TRANSITION_OUT_MS = 280;

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [currentChapterId, setCurrentChapterId] =
    useState<ChapterId>(INITIAL_CHAPTER_ID);
  const [visitedChapterIds, setVisitedChapterIds] = useState<ChapterId[]>([
    INITIAL_CHAPTER_ID,
  ]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] =
    useState<TransitionDirection>('forward');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const audioAvailable = Boolean(siteConfig.audio.ambientMusicPath);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioEnabledRef = useRef(false);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  // Track user's reduced-motion preference dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();

    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Optional user-triggered ambient audio (never autoplays)
  useEffect(() => {
    if (!audioAvailable || !siteConfig.audio.ambientMusicPath) {
      return;
    }

    const audio = new Audio(siteConfig.audio.ambientMusicPath);
    audio.loop = true;
    audio.volume = 0.42;
    audio.preload = 'none';
    audioRef.current = audio;

    const handleVisibility = () => {
      if (document.hidden && !audio.paused) {
        audio.pause();
      } else if (!document.hidden && audioEnabledRef.current) {
        void audio.play().catch(() => {
          setAudioEnabled(false);
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      audio.pause();
      audioRef.current = null;
    };
  }, [audioAvailable]);

  // Cleanup any pending transition timer
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const toggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      const audio = audioRef.current;

      if (audio) {
        if (next) {
          void audio.play().catch(() => {
            setAudioEnabled(false);
          });
        } else {
          audio.pause();
        }
      }

      return next;
    });
  }, []);

  const goToChapter = useCallback(
    (targetId: ChapterId) => {
      if (targetId === currentChapterId || isTransitioning) {
        return;
      }

      const fromIdx = getChapterIndex(currentChapterId);
      const toIdx = getChapterIndex(targetId);
      setTransitionDirection(toIdx >= fromIdx ? 'forward' : 'backward');

      const delay = prefersReducedMotion ? 0 : TRANSITION_OUT_MS;
      if (delay === 0) {
        setCurrentChapterId(targetId);
        setVisitedChapterIds((prev) =>
          prev.includes(targetId) ? prev : [...prev, targetId],
        );
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setIsTransitioning(true);
      transitionTimerRef.current = window.setTimeout(() => {
        setCurrentChapterId(targetId);
        setVisitedChapterIds((prev) =>
          prev.includes(targetId) ? prev : [...prev, targetId],
        );
        window.scrollTo({ top: 0, behavior: 'auto' });
        setIsTransitioning(false);
        transitionTimerRef.current = null;
      }, delay);
    },
    [currentChapterId, isTransitioning, prefersReducedMotion],
  );

  const goNext = useCallback(() => {
    const next = getNextChapter(currentChapterId);
    if (next) {
      goToChapter(next.id);
    }
  }, [currentChapterId, goToChapter]);

  const goPrevious = useCallback(() => {
    const prev = getPreviousChapter(currentChapterId);
    if (prev) {
      goToChapter(prev.id);
    }
  }, [currentChapterId, goToChapter]);

  const currentChapter = useMemo(
    () => getChapterById(currentChapterId),
    [currentChapterId],
  );

  const nextChapter = useMemo(
    () => getNextChapter(currentChapterId),
    [currentChapterId],
  );

  const previousChapter = useMemo(
    () => getPreviousChapter(currentChapterId),
    [currentChapterId],
  );

  const progressPercent = useMemo(() => {
    const total = CHAPTER_REGISTRY.length;
    if (total <= 1) {
      return 100;
    }
    return Math.round((getChapterIndex(currentChapterId) / (total - 1)) * 100);
  }, [currentChapterId]);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      chapters: CHAPTER_REGISTRY,
      currentChapter,
      nextChapter,
      previousChapter,
      visitedChapterIds,
      progressPercent,
      isTransitioning,
      transitionDirection,
      audioEnabled,
      audioAvailable,
      prefersReducedMotion,
      goToChapter,
      goNext,
      goPrevious,
      toggleAudio,
    }),
    [
      currentChapter,
      nextChapter,
      previousChapter,
      visitedChapterIds,
      progressPercent,
      isTransitioning,
      transitionDirection,
      audioEnabled,
      audioAvailable,
      prefersReducedMotion,
      goToChapter,
      goNext,
      goPrevious,
      toggleAudio,
    ],
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperience must be used inside ExperienceProvider.');
  }
  return context;
}
