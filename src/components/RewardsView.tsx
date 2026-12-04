import React, { useState } from 'react';
import { Check, Lock, Sparkles, Star, Volume2 } from 'lucide-react';
import { REWARD_BADGES, type RewardBadge } from '../data/curriculum';
import type { LearningState } from '../utils/learningState';
import { StickerIllustration } from './Mascots';
import { ConfettiBurst } from './ConfettiBurst';
import {
  playRewardUnlockChime,
  playStickerSound,
  playTryAgainBoop,
  speakText,
} from '../utils/audio';

interface RewardsViewProps {
  state: LearningState;
  onRedeemBadge: (badgeId: string, cost: number) => boolean;
  onEquipBadge: (badgeId: string) => void;
  onGoLearn: () => void;
}

export const RewardsView: React.FC<RewardsViewProps> = ({
  state,
  onRedeemBadge,
  onEquipBadge,
  onGoLearn,
}) => {
  const [recentBanner, setRecentBanner] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [bouncingId, setBouncingId] = useState<string | null>(null);

  const triggerStickerBounce = (badgeId: string) => {
    setBouncingId(badgeId);
    setTimeout(() => {
      setBouncingId((prev) => (prev === badgeId ? null : prev));
    }, 650);
  };

  const handleStickerTap = (badge: RewardBadge) => {
    const isUnlocked = state.unlockedBadgeIds.includes(badge.id);

    if (isUnlocked) {
      playStickerSound(badge.soundId, state.soundEnabled);
      triggerStickerBounce(badge.id);
      onEquipBadge(badge.id);
      setRecentBanner(`${badge.spokenLine} (${badge.name} is now your active companion!)`);
      speakText(badge.spokenLine, state.soundEnabled);
      return;
    }

    if (state.stars < badge.cost) {
      playTryAgainBoop(state.soundEnabled);
      setRecentBanner(
        `You need ${badge.cost - state.stars} more stars to unlock ${badge.name}. Complete lessons or stories to earn more!`
      );
      return;
    }

    const ok = onRedeemBadge(badge.id, badge.cost);
    if (ok) {
      playRewardUnlockChime(state.soundEnabled);
      playStickerSound(badge.soundId, state.soundEnabled);
      triggerStickerBounce(badge.id);
      speakText(`Hooray! ${badge.spokenLine}`, state.soundEnabled);
      setShowConfetti(true);
      setRecentBanner(`Hooray! You unlocked the ${badge.name} sticker!`);
      setTimeout(() => setShowConfetti(false), 1800);
    }
  };

  return (
    <div className="relative flex flex-col gap-5 pb-6">
      <ConfettiBurst active={showConfetti} fullScreen />

      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A]">
            My Sticker Album
          </h1>
          <p className="text-sm text-[#404942]">
            Collect animated woodland stickers with your stars!
          </p>
        </div>

        <div
          role="status"
          aria-label={`Available stars: ${state.stars}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF4CC] text-[#4A3500] font-[family-name:var(--font-mono)] text-base font-bold tabular-nums shadow-sm shrink-0"
        >
          <Star className="w-4 h-4 fill-[#F7C948] text-[#4A3500]" aria-hidden="true" />
          <span data-testid="rewards-star-count">{state.stars}</span>
        </div>
      </header>

      {/* Album Progress Banner */}
      <div className="rounded-3xl bg-[#E1F2E7] p-4 border border-[#286743]/15 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#286743] shrink-0" aria-hidden="true" />
          <div>
            <div className="text-sm font-medium text-[#1B1C1A]">
              {state.unlockedBadgeIds.length} of {REWARD_BADGES.length} Stickers Collected
            </div>
            <div className="text-xs text-[#404942]">
              Tap any unlocked sticker to hear its sound &amp; see it bounce!
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onGoLearn}
          className="min-h-[44px] px-4 py-2 rounded-full bg-[#286743] text-white text-xs font-medium whitespace-nowrap shrink-0 hover:bg-[#215738] active:scale-95 transition-transform cursor-pointer"
        >
          Earn More ★
        </button>
      </div>

      {recentBanner && (
        <div
          role="status"
          aria-live="polite"
          data-testid="sticker-feedback-banner"
          className="rounded-2xl bg-[#FFF4CC] border border-[#F7C948] px-4 py-3 text-sm text-[#4A3500] font-medium animate-gentle-pop"
        >
          {recentBanner}
        </div>
      )}

      {/* Collectible Sticker Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {REWARD_BADGES.map((badge) => {
          const isUnlocked = state.unlockedBadgeIds.includes(badge.id);
          const isEquipped = state.equippedBadgeId === badge.id;
          const canAfford = state.stars >= badge.cost;
          const isBouncing = bouncingId === badge.id;

          return (
            <article
              key={badge.id}
              data-testid={`sticker-card-${badge.id}`}
              className={`rounded-3xl bg-white p-4 border shadow-sm flex flex-col items-center justify-between text-center gap-3 transition-all ${
                isEquipped
                  ? 'border-2 border-[#286743] ring-2 ring-[#E1F2E7]'
                  : 'border-[#C0C9BF]/60'
              }`}
            >
              {/* Clickable Sticker Illustration Surface */}
              <button
                type="button"
                onClick={() => handleStickerTap(badge)}
                aria-label={
                  isUnlocked
                    ? `Play ${badge.name} sticker sound and equip`
                    : `Unlock ${badge.name} sticker for ${badge.cost} stars`
                }
                className={`relative w-24 h-24 rounded-3xl ${
                  isUnlocked ? badge.bgClass : 'bg-[#F5F3F0]'
                } flex items-center justify-center shadow-sm cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
                  isBouncing ? 'animate-sticker-bounce' : ''
                }`}
              >
                <StickerIllustration
                  stickerId={badge.stickerId}
                  locked={!isUnlocked}
                  className="w-20 h-20"
                />

                {!isUnlocked ? (
                  <span
                    className="absolute -bottom-1.5 -right-1.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-white border border-[#C0C9BF] text-[11px] font-[family-name:var(--font-mono)] font-bold text-[#4A3500] shadow-sm"
                    aria-hidden="true"
                  >
                    <Lock className="w-3 h-3 text-[#707971]" />
                    <span>{badge.cost}★</span>
                  </span>
                ) : (
                  <span
                    className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-white border border-[#286743]/30 text-[#286743] flex items-center justify-center shadow-sm"
                    aria-hidden="true"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>

              <div>
                <h2 className="font-[family-name:var(--font-headline)] text-xl text-[#1B1C1A] leading-tight">
                  {badge.name}
                </h2>
                <p className="text-xs text-[#404942] mt-0.5">{badge.description}</p>
              </div>

              <button
                type="button"
                onClick={() => handleStickerTap(badge)}
                aria-label={
                  isEquipped
                    ? `${badge.name} active companion, tap to play sound`
                    : isUnlocked
                    ? `Play and equip ${badge.name}`
                    : `Unlock ${badge.name} for ${badge.cost} stars`
                }
                className={`w-full min-h-[44px] px-3 py-2 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                  isEquipped
                    ? 'bg-[#E1F2E7] text-[#286743] border border-[#286743]'
                    : isUnlocked
                    ? 'bg-[#286743] text-white hover:bg-[#215738]'
                    : canAfford
                    ? 'bg-[#FFF4CC] text-[#4A3500] border border-[#F7C948] hover:bg-[#fde9a4]'
                    : 'bg-[#F5F3F0] text-[#707971] border border-[#C0C9BF]'
                }`}
              >
                {isEquipped ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Equipped</span>
                  </>
                ) : isUnlocked ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Play Sticker</span>
                  </>
                ) : (
                  <>
                    <Star className="w-3.5 h-3.5 fill-[#F7C948] text-[#4A3500] shrink-0" aria-hidden="true" />
                    <span className="font-[family-name:var(--font-mono)] font-bold tabular-nums">
                      Unlock {badge.cost}
                    </span>
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
