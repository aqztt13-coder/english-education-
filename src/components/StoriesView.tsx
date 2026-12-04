import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  HelpCircle,
  Pause,
  Play,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MINI_STORIES, type MiniStory } from '../data/storiesData';
import { StoryScene } from './StoryScenes';
import { ConfettiBurst } from './ConfettiBurst';
import { CelebratingFox } from './Mascots';
import {
  getRandomEncouragementPhrase,
  getRandomTryAgainPhrase,
  playModuleCelebrationFanfare,
  playTapSound,
  playTryAgainBoop,
  speakSentenceWithKaraoke,
  speakText,
} from '../utils/audio';

interface StoriesViewProps {
  stars: number;
  completedStoryIds: string[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onCompleteStory: (story: MiniStory) => void;
  onBackHome: () => void;
}

export const StoriesView: React.FC<StoriesViewProps> = ({
  stars,
  completedStoryIds,
  soundEnabled,
  onToggleSound,
  onCompleteStory,
  onBackHome,
}) => {
  const [selectedStoryId, setSelectedStoryId] = useState<string>(MINI_STORIES[0].id);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [readToMeActive, setReadToMeActive] = useState<boolean>(false);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [tappedWordIndex, setTappedWordIndex] = useState<number | null>(null);
  const [justFinishedStory, setJustFinishedStory] = useState<MiniStory | null>(null);
  const [showFullConfetti, setShowFullConfetti] = useState<boolean>(false);

  // Per-story 1-question comprehension quiz state on Slide 4
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [quizSolved, setQuizSolved] = useState<boolean>(false);

  const stopSpeechRef = useRef<(() => void) | null>(null);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const story = MINI_STORIES.find((s) => s.id === selectedStoryId) ?? MINI_STORIES[0];
  const slide = story.slides[slideIndex] ?? story.slides[0];
  const words = slide.text.trim().split(/\s+/).filter(Boolean);
  const isLastSlide = slideIndex === story.slides.length - 1;
  const isStoryAlreadyRead = completedStoryIds.includes(story.id);

  const stopCurrentNarration = () => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    if (stopSpeechRef.current) {
      stopSpeechRef.current();
      stopSpeechRef.current = null;
    }
    setActiveWordIndex(null);
  };

  useEffect(() => {
    return () => {
      stopCurrentNarration();
    };
  }, []);

  // Auto-play narration when "Read to Me" is toggled on or slide changes while active
  useEffect(() => {
    if (!readToMeActive) {
      stopCurrentNarration();
      return;
    }

    stopCurrentNarration();
    const cancel = speakSentenceWithKaraoke(slide.text, soundEnabled, {
      rate: 0.85,
      onWordIndex: (idx) => setActiveWordIndex(idx),
      onEnd: () => {
        if (slideIndex < story.slides.length - 1) {
          autoAdvanceTimerRef.current = setTimeout(() => {
            setSlideIndex((prev) => Math.min(story.slides.length - 1, prev + 1));
          }, 550);
        } else {
          setReadToMeActive(false);
        }
      },
    });
    stopSpeechRef.current = cancel;

    return () => {
      stopCurrentNarration();
    };
  }, [readToMeActive, slide.id, story.id, slideIndex, soundEnabled]);

  const handleSelectStory = (nextStoryId: string) => {
    playTapSound(soundEnabled);
    stopCurrentNarration();
    setReadToMeActive(false);
    setJustFinishedStory(null);
    setSelectedStoryId(nextStoryId);
    setSlideIndex(0);
    setTappedWordIndex(null);
    setSelectedQuizOption(null);
    setQuizFeedback(null);
    setQuizSolved(false);
  };

  const handleWordTap = (rawWord: string, idx: number) => {
    setReadToMeActive(false);
    stopCurrentNarration();
    playTapSound(soundEnabled);
    setTappedWordIndex(idx);
    const cleaned = rawWord.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
    speakText(cleaned || rawWord, soundEnabled, 0.85);
    setTimeout(() => {
      setTappedWordIndex((curr) => (curr === idx ? null : curr));
    }, 800);
  };

  const handleReadSlideOnce = () => {
    setReadToMeActive(false);
    stopCurrentNarration();
    playTapSound(soundEnabled);
    const cancel = speakSentenceWithKaraoke(slide.text, soundEnabled, {
      rate: 0.85,
      onWordIndex: (idx) => setActiveWordIndex(idx),
    });
    stopSpeechRef.current = cancel;
  };

  const triggerStoryCompletion = () => {
    setReadToMeActive(false);
    stopCurrentNarration();
    playModuleCelebrationFanfare(soundEnabled);
    const praise = getRandomEncouragementPhrase();
    speakText(
      `${praise} ${story.quiz.encouragement} Plus ${story.starsReward} stars!`,
      soundEnabled,
      0.85
    );
    setJustFinishedStory(story);
    setShowFullConfetti(true);
    onCompleteStory(story);
    setTimeout(() => setShowFullConfetti(false), 2200);
  };

  const handleQuizOptionClick = (optionIdx: number) => {
    if (quizSolved) return;
    setSelectedQuizOption(optionIdx);

    if (optionIdx === story.quiz.correctIndex) {
      setQuizSolved(true);
      setQuizFeedback(story.quiz.encouragement);
      triggerStoryCompletion();
    } else {
      playTryAgainBoop(soundEnabled);
      const hint = getRandomTryAgainPhrase();
      setQuizFeedback(hint);
      speakText(hint, soundEnabled, 0.85);
    }
  };

  const handleFinishStory = () => {
    if (quizSolved) {
      triggerStoryCompletion();
      return;
    }
    playTapSound(soundEnabled);
    setQuizFeedback('Answer the quick story question above to collect your +15 Stars!');
    speakText(story.quiz.question, soundEnabled, 0.85);
  };

  return (
    <div className="relative flex flex-col gap-4 pb-6">
      <ConfettiBurst active={showFullConfetti} fullScreen />

      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            playTapSound(soundEnabled);
            stopCurrentNarration();
            onBackHome();
          }}
          aria-label="Back to Home"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#1B1C1A] border border-[#C0C9BF] shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="text-center min-w-0">
          <h1 className="font-[family-name:var(--font-headline)] text-2xl sm:text-3xl text-[#1B1C1A] leading-tight">
            Storybook Corner
          </h1>
          <p className="text-xs text-[#404942]">
            {completedStoryIds.length} of {MINI_STORIES.length} mini-stories read
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            data-testid="stories-sound-toggle"
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="w-11 h-11 rounded-full bg-white border border-[#C0C9BF] text-[#404942] flex items-center justify-center shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#286743]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#707971]" aria-hidden="true" />
            )}
          </button>

          <div
            role="status"
            aria-label={`Star balance ${stars}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4CC] text-[#4A3500] font-[family-name:var(--font-mono)] text-sm font-bold tabular-nums shadow-sm"
          >
            <Star className="w-4 h-4 fill-[#F7C948] text-[#4A3500]" aria-hidden="true" />
            <span data-testid="stories-star-count">{stars}</span>
          </div>
        </div>
      </header>

      {/* 8 Story Picker Cards */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        role="tablist"
        aria-label="Choose a mini-story"
      >
        {MINI_STORIES.map((item) => {
          const active = item.id === story.id;
          const isRead = completedStoryIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`story-tab-${item.id}`}
              onClick={() => handleSelectStory(item.id)}
              className={`no-select-touch relative min-h-[60px] rounded-2xl p-2.5 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                active
                  ? `${item.themeBg} border-2 border-[#286743] shadow-sm`
                  : 'bg-white border-[#C0C9BF]/70 hover:border-[#286743]'
              }`}
            >
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#404942]">
                Story {item.number}
              </span>
              <span className="text-xs font-medium text-[#1B1C1A] leading-snug line-clamp-2">
                {item.title}
              </span>
              {isRead && (
                <span
                  aria-label="Story read"
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#F7C948] border border-white text-[#4A3500] flex items-center justify-center shadow-sm"
                >
                  <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Storybook Slide Reader Card */}
      <section
        aria-label={story.title}
        className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/60 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#286743]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#286743]">
                Slide {slideIndex + 1} of {story.slides.length}
              </span>
              {isStoryAlreadyRead && (
                <span className="px-2 py-0.5 rounded-full bg-[#FFF4CC] text-[#4A3500] text-[10px] font-bold">
                  Completed
                </span>
              )}
            </div>
            <h2 className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A] leading-tight mt-0.5">
              {story.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReadSlideOnce}
              aria-label="Hear this slide"
              className="w-11 h-11 rounded-full bg-[#E2F2FD] text-[#00628D] flex items-center justify-center hover:bg-[#cde8fb] active:scale-95 transition-transform cursor-pointer"
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                playTapSound(soundEnabled);
                setReadToMeActive((prev) => !prev);
              }}
              aria-pressed={readToMeActive}
              data-testid="read-to-me-toggle"
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shadow-sm transition-all cursor-pointer active:scale-95 ${
                readToMeActive
                  ? 'bg-[#994530] text-white'
                  : 'bg-[#286743] text-white hover:bg-[#215738]'
              }`}
            >
              {readToMeActive ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>Pause Reading</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Read to Me</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Illustrated Storybook SVG Scene */}
        <div className="rounded-2xl overflow-hidden border border-[#C0C9BF]/40 shadow-sm bg-[#FAF8F5]">
          <StoryScene scene={slide.scene} className="w-full h-auto block" />
        </div>

        {/* Interactive Word-by-Word Karaoke Sentence */}
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE8E5] p-4 flex flex-col gap-2">
          <div
            data-testid="story-words-container"
            className="flex flex-wrap items-center gap-1.5 leading-relaxed"
          >
            {words.map((word, idx) => {
              const isHighlighted = activeWordIndex === idx || tappedWordIndex === idx;
              return (
                <button
                  key={`${slide.id}-w-${idx}`}
                  type="button"
                  onClick={() => handleWordTap(word, idx)}
                  aria-label={`Pronounce word ${word}`}
                  data-word-active={isHighlighted ? 'true' : 'false'}
                  className={`no-select-touch px-2 py-1 rounded-xl font-[family-name:var(--font-headline)] text-2xl sm:text-[26px] transition-all cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FFF4CC] text-[#994530] ring-2 ring-[#F7C948] scale-105 shadow-xs'
                      : 'text-[#1B1C1A] hover:bg-[#E1F2E7]/70'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#404942]">
            Tap any word to hear it spoken aloud, or press <strong>Read to Me</strong>!
          </p>
        </div>

        {/* Slide 4 Comprehension Check */}
        {isLastSlide && (
          <div
            data-testid="story-comprehension-quiz"
            className="rounded-2xl bg-[#FFF4CC]/60 border border-[#F7C948] p-4 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#994530] shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-xs font-bold text-[#994530]">Quick Story Check!</span>
                  <h3 className="text-sm font-medium text-[#1B1C1A] leading-snug">
                    {story.quiz.question}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  speakText(story.quiz.question, soundEnabled, 0.85);
                }}
                aria-label="Hear comprehension question"
                className="w-10 h-10 rounded-full bg-white text-[#00628D] border border-[#C0C9BF] flex items-center justify-center shrink-0 hover:bg-[#E2F2FD] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {story.quiz.options.map((option, idx) => {
                const isSelected = selectedQuizOption === idx;
                const isRight = idx === story.quiz.correctIndex;
                return (
                  <button
                    key={option}
                    type="button"
                    data-testid={`story-quiz-option-${idx}`}
                    onClick={() => handleQuizOptionClick(idx)}
                    disabled={quizSolved && !isRight}
                    className={`no-select-touch min-h-[48px] px-3 py-2 rounded-2xl border-2 text-xs font-medium text-center transition-all cursor-pointer ${
                      quizSolved && isRight
                        ? 'bg-[#E1F2E7] border-[#286743] text-[#286743] font-bold shadow-sm'
                        : isSelected && !isRight
                        ? 'bg-[#FFDAD6] border-[#BA1A1A] text-[#93000A]'
                        : 'bg-white border-[#C0C9BF] text-[#1B1C1A] hover:border-[#286743] active:scale-95'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {quizFeedback && (
              <p
                role="status"
                data-testid="story-quiz-feedback"
                className={`text-xs font-medium ${
                  quizSolved ? 'text-[#286743]' : 'text-[#994530]'
                }`}
              >
                {quizFeedback}
              </p>
            )}
          </div>
        )}

        {/* Slide Progress Dots */}
        <div className="flex items-center justify-center gap-2" aria-label="Story slide progress">
          {story.slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playTapSound(soundEnabled);
                setReadToMeActive(false);
                stopCurrentNarration();
                setSlideIndex(idx);
              }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? 'w-7 bg-[#286743]'
                  : 'w-2.5 bg-[#C0C9BF] hover:bg-[#286743]/50'
              }`}
            />
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={slideIndex === 0}
            onClick={() => {
              playTapSound(soundEnabled);
              setReadToMeActive(false);
              stopCurrentNarration();
              setSlideIndex((i) => Math.max(0, i - 1));
            }}
            className="min-h-[48px] px-4 py-2 rounded-full bg-[#F5F3F0] border border-[#C0C9BF] text-sm font-medium text-[#1B1C1A] inline-flex items-center justify-center gap-1.5 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          {!isLastSlide ? (
            <button
              type="button"
              data-testid="story-next-slide"
              onClick={() => {
                playTapSound(soundEnabled);
                setReadToMeActive(false);
                stopCurrentNarration();
                setSlideIndex((i) => Math.min(story.slides.length - 1, i + 1));
              }}
              className="min-h-[48px] px-4 py-2 rounded-full bg-[#286743] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#215738] active:scale-95 transition-transform cursor-pointer"
            >
              <span>Next Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              data-testid="finish-story-btn"
              onClick={handleFinishStory}
              className={`min-h-[48px] px-3 py-2 rounded-full text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm active:scale-95 transition-transform cursor-pointer ${
                quizSolved
                  ? 'bg-[#F7C948] text-[#4A3500] border border-[#4A3500]/15 hover:bg-[#f2be2e]'
                  : 'bg-[#286743] text-white hover:bg-[#215738]'
              }`}
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{quizSolved ? `Done! (+${story.starsReward} ★)` : `Check (+${story.starsReward} ★)`}</span>
            </button>
          )}
        </div>
      </section>

      {justFinishedStory && (
        <div
          data-testid="story-complete-banner"
          role="status"
          className="rounded-3xl bg-[#E1F2E7] border border-[#286743]/30 p-4 flex items-center gap-3 shadow-sm animate-gentle-pop"
        >
          <CelebratingFox className="w-16 h-16 shrink-0" />
          <div className="flex flex-col gap-0.5">
            <span className="inline-flex items-center self-start gap-1 px-2.5 py-0.5 rounded-full bg-[#F7C948] text-[#4A3500] text-xs font-bold">
              +{justFinishedStory.starsReward} Stars Earned!
            </span>
            <p className="text-base font-medium text-[#1B1C1A]">
              Hooray! You finished &ldquo;{justFinishedStory.title}&rdquo;!
            </p>
            <p className="text-xs text-[#404942]">
              Pick another mini-story above or visit My Sticker Album to spend your stars.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
