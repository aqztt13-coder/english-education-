import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_LEARNING_STATE,
  addCustomExercise,
  completeLessonActivity,
  completeStoryActivity,
  createQuickQuizQueue,
  computeCurriculumStats,
  deleteCustomExercise,
  didCompleteModule,
  equipRewardBadge,
  exportLearningStateJson,
  formatLearningDuration,
  getCombinedExercises,
  hydrateLearningState,
  isDailyLimitReached,
  isValidParentPin,
  parseLearningStateBackup,
  recordSessionMinute,
  redeemRewardBadge,
  updateCustomExercise,
  computeDailyGoalProgress,
  verifyParentPin,
  checkPairMatch,
  buildParentInsightMessage,
} from './learningState';
import {
  CURRICULUM_MODULES,
  EXERCISES,
  filterExercisesByDifficulty,
  getExercisesByModule,
  type Exercise,
} from '../data/lessonsData';
import { MINI_STORIES } from '../data/storiesData';
import { REWARD_BADGES } from '../data/curriculum';

test('lessonsData contains 45 exercises covering complete A-Z tracing and A-Z case matching', () => {
  assert.equal(CURRICULUM_MODULES.length, 4);
  assert.equal(EXERCISES.length, 45);
  assert.equal(getExercisesByModule('vocabulary').length, 5);
  assert.equal(getExercisesByModule('tracing').length, 26);
  assert.equal(getExercisesByModule('cases').length, 9);
  assert.equal(getExercisesByModule('math').length, 5);

  const expectedAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const tracedLetters = getExercisesByModule('tracing').map((ex) => ex.tracingData?.character);
  assert.deepEqual(tracedLetters, expectedAlphabet);

  const caseUpperLetters = getExercisesByModule('cases').flatMap((ex) =>
    (ex.caseMatchItems ?? []).map((item) => item.upper)
  );
  const caseLowerLetters = getExercisesByModule('cases').flatMap((ex) =>
    (ex.caseMatchItems ?? []).map((item) => item.lower)
  );
  assert.deepEqual(caseUpperLetters, expectedAlphabet);
  assert.deepEqual(
    caseLowerLetters,
    expectedAlphabet.map((ch) => ch.toLowerCase())
  );
});

test('difficulty filter separates Easy (4-5 yrs) and Medium (6-8 yrs) across all modules', () => {
  const all = filterExercisesByDifficulty(EXERCISES, 'all');
  const easy = filterExercisesByDifficulty(EXERCISES, 'easy');
  const medium = filterExercisesByDifficulty(EXERCISES, 'medium');

  assert.equal(all.length, 45);
  assert.ok(easy.length > 0);
  assert.ok(medium.length > 0);
  assert.equal(easy.length + medium.length, 45);

  for (const mod of CURRICULUM_MODULES) {
    assert.ok(easy.some((e) => e.moduleId === mod.id));
    assert.ok(medium.some((e) => e.moduleId === mod.id));
  }
});

test('all 8 mini-stories have 4 slides, comprehension quizzes, and 6 sticker badges exist', () => {
  assert.equal(MINI_STORIES.length, 8);
  MINI_STORIES.forEach((story) => {
    assert.equal(story.slides.length, 4);
    assert.equal(story.starsReward, 15);
    assert.ok(story.quiz.question.length > 5);
    assert.ok(story.quiz.options.length >= 3);
    assert.ok(
      story.quiz.correctIndex >= 0 && story.quiz.correctIndex < story.quiz.options.length
    );
  });
  assert.equal(REWARD_BADGES.length, 6);
  assert.deepEqual(
    REWARD_BADGES.map((b) => [b.name, b.cost]),
    [
      ['Golden Lion', 30],
      ['Astronaut Fox', 50],
      ['Magic Owl', 80],
      ['Rainbow Bunny', 100],
      ['Super Bear', 150],
      ['Crown Dragon', 200],
    ]
  );
});

test('daily limit detection, session tracking, and PIN validation behave accurately', () => {
  assert.equal(isDailyLimitReached(20, 30, false), false);
  assert.equal(isDailyLimitReached(30, 30, false), true);
  assert.equal(isDailyLimitReached(35, 30, true), false);

  assert.equal(isValidParentPin('1234'), true);
  assert.equal(isValidParentPin('9876'), true);
  assert.equal(isValidParentPin('12a4'), false);
  assert.equal(isValidParentPin('123'), false);

  const ticked = recordSessionMinute(INITIAL_LEARNING_STATE, 2);
  assert.equal(ticked.todayMinutes, 22);
  assert.equal(ticked.totalLearningMinutes, 1472);
  assert.equal(ticked.weeklyActivity[6].minutes, 22);
});

test('custom exercise CRUD appends, edits, and deletes cleanly in curriculum', () => {
  const customMath: Exercise = {
    id: 'custom-1',
    number: 46,
    level: 6,
    difficulty: 'easy',
    moduleId: 'math',
    moduleTitle: 'Counting & Simple Pre-Math',
    shortLabel: 'Custom',
    title: 'Count 3 Stars',
    subject: 'math',
    type: 'math',
    starsReward: 10,
    mathData: {
      kind: 'count',
      prompt: 'Count 3 stars!',
      speechPrompt: 'How many stars do you see?',
      illustration: 'star',
      leftCount: 3,
      answer: 3,
      options: [2, 3, 4, 5],
    },
  };

  const added = addCustomExercise(INITIAL_LEARNING_STATE, customMath);
  assert.equal(added.customExercises.length, 1);
  const combined = getCombinedExercises(EXERCISES, added.customExercises);
  assert.equal(combined.length, 46);
  assert.equal(combined[45].number, 46);

  const edited = updateCustomExercise(added, { ...customMath, title: 'Count 4 Stars' });
  assert.equal(edited.customExercises[0].title, 'Count 4 Stars');

  const deleted = deleteCustomExercise(edited, 'custom-1');
  assert.equal(deleted.customExercises.length, 0);
});

test('JSON backup export, restore, and legacy hydration round-trip cleanly', () => {
  const modified = completeStoryActivity(
    completeLessonActivity(INITIAL_LEARNING_STATE, {
      exerciseId: 'ex-1',
      title: 'Animals: Cat, Dog & Fox',
      subject: 'english',
      starsToAdd: 10,
      minutesToAdd: 5,
    }),
    {
      storyId: 'story-leo-colors',
      title: 'Leo the Lion Learns Colors',
    }
  );

  const json = exportLearningStateJson(modified);
  const restored = parseLearningStateBackup(json);
  assert.equal(restored.ok, true);
  if (restored.ok) {
    assert.equal(restored.state.stars, 145);
    assert.deepEqual(restored.state.completedExerciseIds, ['ex-1']);
    assert.deepEqual(restored.state.completedStoryIds, ['story-leo-colors']);
  }

  const invalid = parseLearningStateBackup('{"hello": "world"}');
  assert.equal(invalid.ok, false);

  const malformed = parseLearningStateBackup('not json');
  assert.equal(malformed.ok, false);

  const hydratedPartial = hydrateLearningState({ stars: 250, childName: 'Leo' });
  assert.equal(hydratedPartial.stars, 250);
  assert.equal(hydratedPartial.childName, 'Leo');
  assert.equal(hydratedPartial.dailyGoalMinutes, 30);
});

test('didCompleteModule detects transition from 4/5 to 5/5', () => {
  const vocab = getExercisesByModule('vocabulary');
  const firstFour = vocab.slice(0, 4).map((e) => e.id);
  const allFive = vocab.map((e) => e.id);
  assert.equal(didCompleteModule(firstFour, allFive, vocab), true);
  assert.equal(didCompleteModule(allFive, [...allFive, 'ex-6'], vocab), false);
});

test('completeStoryActivity awards +15 stars, logs story minutes, and records storyId', () => {
  const updated = completeStoryActivity(INITIAL_LEARNING_STATE, {
    storyId: 'story-barnaby-apple',
    title: "Barnaby Bear's Red Apple",
  });
  assert.equal(updated.stars, 135);
  assert.equal(updated.todayMinutes, 25);
  assert.equal(updated.weeklyActivity[6].minutes, 25);
  assert.deepEqual(updated.completedStoryIds, ['story-barnaby-apple']);
  assert.ok(updated.recentActivities[0].title.includes("Barnaby Bear's Red Apple"));
});

test('initial state starts with 120 stars, 7-day streak, and 20/30 daily goal', () => {
  assert.equal(INITIAL_LEARNING_STATE.stars, 120);
  assert.equal(INITIAL_LEARNING_STATE.streakDays, 7);
  assert.equal(INITIAL_LEARNING_STATE.todayMinutes, 20);
  assert.equal(INITIAL_LEARNING_STATE.dailyGoalMinutes, 30);
  assert.deepEqual(INITIAL_LEARNING_STATE.completedExerciseIds, []);
});

test('createQuickQuizQueue returns all 45 unique exercise IDs in shuffled order', () => {
  let seed = 0.42;
  const deterministicRng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const queue = createQuickQuizQueue(EXERCISES, deterministicRng);
  assert.equal(queue.length, 45);
  assert.equal(new Set(queue).size, 45);
});

test('computeCurriculumStats calculates totals and per-module counts across 45 exercises', () => {
  const stats = computeCurriculumStats(EXERCISES, ['ex-1', 'ex-2', 'ex-6', 'ex-41', 'ex-45']);
  assert.equal(stats.totalExercises, 45);
  assert.equal(stats.completedCount, 5);
  assert.equal(stats.percentComplete, 11);
  assert.equal(stats.byModule.tracing.total, 26);
  assert.equal(stats.byModule.cases.total, 9);
});

test('redeemRewardBadge, equipRewardBadge, formatLearningDuration, and PIN helpers work', () => {
  const first = redeemRewardBadge(INITIAL_LEARNING_STATE, 'golden-lion', 30);
  assert.equal(first.redeemed, true);
  assert.equal(first.nextState.stars, 90);
  assert.equal(equipRewardBadge(first.nextState, 'golden-lion').equippedBadgeId, 'golden-lion');
  assert.equal(formatLearningDuration(1470), '24h 30m');
  assert.equal(computeDailyGoalProgress(20, 30).percent, 67);
  assert.equal(verifyParentPin('1234', '1234'), true);
  assert.equal(checkPairMatch('apple', 'apple'), true);
  assert.ok(buildParentInsightMessage(first.nextState).length > 10);
});
