import { useMemo, useState } from 'react';
import { Bookmark, Check, Minus, Plus, Shield } from 'lucide-react';
import { isRewardLimitReached, STORE_REWARDS } from '../data/campaignData';
import { Translations } from '../i18n/translations';
import { Lang, RewardCategory } from '../types';

type RewardFilter = 'all' | RewardCategory | 'wishlist';

interface RewardsViewProps {
  t: Translations;
  lang: Lang;
  availableTokens: number;
  remainingEarnableTokens: number;
  redeemedRewards: Record<string, number>;
  wishlistRewardIds: string[];
  onToggleWishlist: (rewardId: string) => void;
  onRedeemReward: (rewardId: string) => void;
  onUndoRedeemReward: (rewardId: string) => void;
}

export function RewardsView({
  t,
  lang,
  availableTokens,
  remainingEarnableTokens,
  redeemedRewards,
  wishlistRewardIds,
  onToggleWishlist,
  onRedeemReward,
  onUndoRedeemReward,
}: RewardsViewProps) {
  const [category, setCategory] = useState<RewardFilter>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const wishlistSet = useMemo(() => new Set(wishlistRewardIds), [wishlistRewardIds]);

  const wishlistTotalCost = useMemo(() => {
    return STORE_REWARDS.reduce((sum, reward) => {
      if (!wishlistSet.has(reward.id)) return sum;
      const bought = redeemedRewards[reward.id] || 0;
      return isRewardLimitReached(reward, bought) ? sum : sum + reward.cost;
    }, 0);
  }, [wishlistSet, redeemedRewards]);

  const totalRedeemedItems = useMemo(
    () => Object.values(redeemedRewards).reduce((sum, count) => sum + count, 0),
    [redeemedRewards]
  );

  const shortfall = Math.max(0, wishlistTotalCost - availableTokens);

  const filteredRewards = useMemo(() => {
    return STORE_REWARDS.filter((reward) => {
      if (category === 'all') return true;
      if (category === 'wishlist') return wishlistSet.has(reward.id);
      return reward.category === category;
    });
  }, [category, wishlistSet]);

  const filterKeys: RewardFilter[] = [
    'all',
    'vehicles',
    'styles',
    'commanders',
    'supplies',
    'wishlist',
  ];

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-sky-200/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {t.rewards.sectionTitle}
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">{t.rewards.sectionSubtitle}</p>
        </div>
        <div className="text-xs text-amber-300/90">{t.rewards.inGameNote}</div>
      </div>

      {/* Budget Planner Summary Bar */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-sky-200/12 bg-[#0e1728] p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-xs text-slate-400">{t.rewards.summary.availableToSpend}</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-amber-300">
            {availableTokens} <span className="text-xs font-normal text-slate-400">{t.calendar.tokensUnit}</span>
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-400">{t.rewards.summary.wishlistCost}</div>
          <div className="mt-1 font-mono-tabular text-2xl font-bold text-white">
            {wishlistTotalCost} <span className="text-xs font-normal text-slate-400">{t.calendar.tokensUnit}</span>
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-400">{t.rewards.summary.tokensShortfall}</div>
          <div
            className={`mt-1 font-mono-tabular text-2xl font-bold ${
              shortfall === 0 ? 'text-emerald-400' : 'text-cyan-300'
            }`}
          >
            {shortfall === 0 ? '0' : shortfall}{' '}
            <span className="text-xs font-normal text-slate-400">
              {shortfall === 0 ? t.rewards.summary.enoughTokens : t.calendar.tokensUnit}
            </span>
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-400">{t.rewards.summary.redeemedCount}</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono-tabular text-2xl font-bold text-white">{totalRedeemedItems}</span>
            <span className="text-xs text-slate-400">
              {wishlistTotalCost > 0
                ? shortfall === 0
                  ? t.rewards.summary.forecastReady
                  : `${t.rewards.summary.forecastNeedMore} +${remainingEarnableTokens}`
                : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Category Segmented Bar */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-sky-200/10 bg-[#0b1322] p-1">
        {filterKeys.map((key) => {
          const active = category === key;
          const countSuffix =
            key === 'wishlist' && wishlistRewardIds.length > 0
              ? ` (${wishlistRewardIds.length})`
              : '';
          return (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#192844] text-cyan-200'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
              }`}
            >
              {t.rewards.categories[key]}
              {countSuffix}
            </button>
          );
        })}
      </div>

      {/* Rewards Grid or Empty Wishlist State */}
      {filteredRewards.length === 0 ? (
        <div className="rounded-xl border border-sky-200/10 bg-[#0e1728] p-10 text-center">
          <p className="text-sm text-slate-400">{t.rewards.emptyWishlist}</p>
          <button
            type="button"
            onClick={() => setCategory('all')}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/25"
          >
            {t.rewards.showAllRewards}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredRewards.map((reward) => {
            const bought = redeemedRewards[reward.id] || 0;
            const limitReached = isRewardLimitReached(reward, bought);
            const canAfford = availableTokens >= reward.cost;
            const inWishlist = wishlistSet.has(reward.id);
            const pctToAfford = Math.min(100, Math.round((availableTokens / reward.cost) * 100));
            const imageFailed = brokenImages[reward.id];

            return (
              <article
                key={reward.id}
                className={`flex flex-col overflow-hidden rounded-xl border transition-colors duration-150 ${
                  inWishlist
                    ? 'border-cyan-400/40 bg-[#101c31]'
                    : reward.highlight
                    ? 'border-amber-400/25 bg-[#0f182a]'
                    : 'border-sky-200/12 bg-[#0e1728]'
                }`}
              >
                {/* Artwork Header with Scrim & Fallback */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#1a2a44_0%,#09111f_75%)]">
                  {!imageFailed ? (
                    <img
                      src={reward.image}
                      alt={reward.name[lang]}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [reward.id]: true }))}
                      className="h-full w-full object-contain object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#13223b] to-[#080f1c] p-6 text-center">
                      <Shield className="h-10 w-10 text-cyan-400/60" />
                      <span className="mt-2 text-xs text-slate-400">{reward.name[lang]}</span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1728] via-transparent to-transparent" />

                  {reward.tier && (
                    <div className="absolute left-3 top-3 rounded-md border border-amber-300/40 bg-black/60 px-2 py-1 font-display text-xs font-semibold tracking-wider text-amber-200 backdrop-blur-md">
                      {t.rewards.tierLabel} {reward.tier}
                    </div>
                  )}

                  <div className="absolute right-3 top-3">
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(reward.id)}
                      aria-label={inWishlist ? t.rewards.inWishlist : t.rewards.addToWishlist}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium backdrop-blur-md transition-colors ${
                        inWishlist
                          ? 'border-cyan-300/50 bg-cyan-400/20 text-cyan-100'
                          : 'border-white/15 bg-black/55 text-slate-200 hover:border-cyan-300/40 hover:text-cyan-200'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${inWishlist ? 'fill-cyan-300 text-cyan-300' : ''}`} />
                      <span>{inWishlist ? t.rewards.inWishlist : t.rewards.addToWishlist}</span>
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{t.rewards.categories[reward.category]}</span>
                      <span className="font-mono-tabular">
                        {t.rewards.limitLabel}: {bought}/{reward.maxPurchases ?? '∞'}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-white">{reward.name[lang]}</h3>
                    <div className="mt-0.5 text-xs text-cyan-300/85">{reward.subtitle[lang]}</div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      <span className="text-slate-500">{t.rewards.restrictionsLabel}: </span>
                      {reward.restrictions[lang]}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
                    {/* Price & Affordability Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-slate-400">{t.rewards.costLabel}</span>
                        <span className="font-mono-tabular text-base font-bold text-amber-300">
                          {reward.cost} {t.calendar.tokensUnit}
                        </span>
                      </div>

                      {!limitReached && (
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              canAfford ? 'bg-emerald-400' : 'bg-cyan-400/80'
                            }`}
                            style={{ width: `${pctToAfford}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Redeem Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={limitReached || !canAfford}
                        onClick={() => onRedeemReward(reward.id)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          limitReached
                            ? 'cursor-not-allowed bg-emerald-500/15 text-emerald-300'
                            : canAfford
                            ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                            : 'cursor-not-allowed border border-white/10 bg-white/[0.03] text-slate-500'
                        }`}
                      >
                        {limitReached ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>{t.rewards.maxReached}</span>
                          </>
                        ) : canAfford ? (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>{t.rewards.redeemOne}</span>
                          </>
                        ) : (
                          <span>
                            {t.rewards.needMoreTokens} ({reward.cost - availableTokens})
                          </span>
                        )}
                      </button>

                      {bought > 0 && (
                        <button
                          type="button"
                          onClick={() => onUndoRedeemReward(reward.id)}
                          title={t.rewards.undoRedeem}
                          aria-label={t.rewards.undoRedeem}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
