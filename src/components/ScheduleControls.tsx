import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2, X } from 'lucide-react';
import { THEME_OPTIONS } from './ScheduleCanvas';
import {
  CATEGORY_META,
  DAY_META,
  MAX_CHECKLIST_ITEMS,
  MAX_CLASSES_PER_DAY_PERIOD,
  MAX_CONTACTS,
  PERIOD_META,
  createItemId,
  type ActivityCategory,
  type CaretakerContact,
  type DayKey,
  type ScheduleClassItem,
  type ScheduleFormState,
  type TimePeriod,
} from '../data/scheduleDefaults';

interface ScheduleControlsProps {
  formState: ScheduleFormState;
  onUpdateField: <K extends keyof ScheduleFormState>(
    field: K,
    value: ScheduleFormState[K]
  ) => void;
  onReset: () => void;
}

const PERIOD_ORDER: Record<TimePeriod, number> = {
  morning: 0,
  afternoon: 1,
  evening: 2,
};

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const COMPACT_INPUT_CLASS =
  'w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export function ScheduleControls({
  formState,
  onUpdateField,
  onReset,
}: ScheduleControlsProps) {
  const {
    title,
    subtitle,
    themeId,
    includeWeekends,
    showLegend,
    showChecklist,
    showContacts,
    classes,
    checklistItems,
    contacts,
  } = formState;

  const [selectedDay, setSelectedDay] = useState<DayKey>('mon');
  const [expandedClassId, setExpandedClassId] = useState<string | null>(null);

  const visibleDays = useMemo(
    () => (includeWeekends ? DAY_META : DAY_META.filter((d) => !d.isWeekend)),
    [includeWeekends]
  );

  // If weekends are turned off while Sat/Sun is selected, return cleanly to Monday
  useEffect(() => {
    if (!includeWeekends && (selectedDay === 'sat' || selectedDay === 'sun')) {
      setSelectedDay('mon');
    }
  }, [includeWeekends, selectedDay]);

  const activeDayMeta =
    visibleDays.find((d) => d.key === selectedDay) ?? visibleDays[0];

  const dayCounts = useMemo(() => {
    const counts: Record<DayKey, number> = {
      mon: 0,
      tue: 0,
      wed: 0,
      thu: 0,
      fri: 0,
      sat: 0,
      sun: 0,
    };
    for (const item of classes) {
      counts[item.day] += 1;
    }
    return counts;
  }, [classes]);

  const selectedDayClasses = useMemo(() => {
    return classes
      .filter((item) => item.day === selectedDay)
      .sort((a, b) => PERIOD_ORDER[a.period] - PERIOD_ORDER[b.period]);
  }, [classes, selectedDay]);

  const visibleTotalClasses = useMemo(() => {
    const allowed = new Set(visibleDays.map((d) => d.key));
    return classes.filter((item) => allowed.has(item.day)).length;
  }, [classes, visibleDays]);

  const handleAddClass = () => {
    // Pick the first period on this day that hasn't hit the per-band visual limit
    const preferredOrder: TimePeriod[] = ['afternoon', 'morning', 'evening'];
    let targetPeriod: TimePeriod = 'afternoon';
    for (const p of preferredOrder) {
      const existing = classes.filter(
        (item) => item.day === selectedDay && item.period === p
      ).length;
      if (existing < MAX_CLASSES_PER_DAY_PERIOD) {
        targetPeriod = p;
        break;
      }
    }

    const defaultTimeByPeriod: Record<TimePeriod, string> = {
      morning: '9:00 – 10:30 AM',
      afternoon: '3:30 – 5:00 PM',
      evening: '6:00 – 7:00 PM',
    };

    const newItem: ScheduleClassItem = {
      id: createItemId('cls'),
      day: selectedDay,
      period: targetPeriod,
      category: 'tuition',
      subject: '',
      time: defaultTimeByPeriod[targetPeriod],
      location: '',
      pickup: '',
    };

    onUpdateField('classes', [...classes, newItem]);
    setExpandedClassId(newItem.id);
  };

  const handleUpdateClass = (
    id: string,
    patch: Partial<Omit<ScheduleClassItem, 'id'>>
  ) => {
    onUpdateField(
      'classes',
      classes.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteClass = (id: string) => {
    onUpdateField(
      'classes',
      classes.filter((item) => item.id !== id)
    );
    if (expandedClassId === id) {
      setExpandedClassId(null);
    }
  };

  const handleUpdateChecklistItem = (index: number, value: string) => {
    const next = [...checklistItems];
    next[index] = value.slice(0, 72);
    onUpdateField('checklistItems', next);
  };

  const handleAddChecklistItem = () => {
    if (checklistItems.length >= MAX_CHECKLIST_ITEMS) return;
    onUpdateField('checklistItems', [...checklistItems, '']);
  };

  const handleRemoveChecklistItem = (index: number) => {
    onUpdateField(
      'checklistItems',
      checklistItems.filter((_, idx) => idx !== index)
    );
  };

  const handleUpdateContact = (
    id: string,
    patch: Partial<Omit<CaretakerContact, 'id'>>
  ) => {
    onUpdateField(
      'contacts',
      contacts.map((ct) => (ct.id === id ? { ...ct, ...patch } : ct))
    );
  };

  const handleAddContact = () => {
    if (contacts.length >= MAX_CONTACTS) return;
    onUpdateField('contacts', [
      ...contacts,
      { id: createItemId('ct'), name: '', phone: '' },
    ]);
  };

  const handleRemoveContact = (id: string) => {
    onUpdateField(
      'contacts',
      contacts.filter((ct) => ct.id !== id)
    );
  };

  const selectedDayPeriodCounts: Record<TimePeriod, number> = {
    morning: 0,
    afternoon: 0,
    evening: 0,
  };
  for (const item of selectedDayClasses) {
    selectedDayPeriodCounts[item.period] += 1;
  }
  const isSelectedDayFull =
    selectedDayPeriodCounts.morning >= MAX_CLASSES_PER_DAY_PERIOD &&
    selectedDayPeriodCounts.afternoon >= MAX_CLASSES_PER_DAY_PERIOD &&
    selectedDayPeriodCounts.evening >= MAX_CLASSES_PER_DAY_PERIOD;

  return (
    <>
      {/* 1. Schedule Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            1. Schedule Details
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Schedule Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/80
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={80}
            onChange={(e) => onUpdateField('title', e.target.value)}
            placeholder="Maya's Weekly Schedule"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-subtitle" className="text-xs font-medium text-slate-700">
              Subtitle / Term
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {subtitle.length}/110
            </span>
          </div>
          <input
            id="sheet-subtitle"
            type="text"
            value={subtitle}
            maxLength={110}
            onChange={(e) => onUpdateField('subtitle', e.target.value)}
            placeholder="Grade 4 · Spring Term 2026"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Week Range</span>
          <div
            role="group"
            aria-label="Week range"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            <button
              type="button"
              aria-pressed={!includeWeekends}
              onClick={() => onUpdateField('includeWeekends', false)}
              className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                !includeWeekends
                  ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mon – Fri (5 Days)
            </button>
            <button
              type="button"
              aria-pressed={includeWeekends}
              onClick={() => onUpdateField('includeWeekends', true)}
              className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                includeWeekends
                  ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mon – Sun (7 Days)
            </button>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Weekly Classes & Activities */}
      <section aria-labelledby="section-classes" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-classes" className="text-xs font-semibold text-slate-900">
            2. Weekly Classes
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {visibleTotalClasses} {visibleTotalClasses === 1 ? 'class' : 'classes'}
          </span>
        </div>

        {/* Day Filter Bar */}
        <div
          role="tablist"
          aria-label="Select day of week"
          className={`grid gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80 ${
            includeWeekends ? 'grid-cols-7' : 'grid-cols-5'
          }`}
        >
          {visibleDays.map((day) => {
            const isSelected = selectedDay === day.key;
            const count = dayCounts[day.key];
            return (
              <button
                key={day.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDay(day.key)}
                className={`min-h-[40px] py-1 px-1 rounded-lg flex flex-col items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="text-[11px] font-semibold leading-tight whitespace-nowrap">
                  {day.short}
                </span>
                <span
                  className={`text-[10px] font-tabular leading-tight mt-0.5 ${
                    isSelected ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Day Header & Add Action */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="text-xs text-slate-600 min-w-0">
            <span className="font-semibold text-slate-900">{activeDayMeta.label}</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-300">
              ·
            </span>
            <span className="font-tabular">
              {selectedDayClasses.length}{' '}
              {selectedDayClasses.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAddClass}
            disabled={isSelectedDayFull}
            className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Add Class</span>
          </button>
        </div>

        {/* Selected Day Class List */}
        {selectedDayClasses.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-5 text-center space-y-2">
            <p className="text-xs text-slate-500">
              No classes scheduled for {activeDayMeta.label}.
            </p>
            <button
              type="button"
              onClick={handleAddClass}
              className="text-xs font-semibold text-slate-900 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1"
            >
              Add first class for {activeDayMeta.short}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {selectedDayClasses.map((item) => {
              const isExpanded = expandedClassId === item.id;
              const catMeta = CATEGORY_META[item.category];
              const periodMeta =
                PERIOD_META.find((p) => p.key === item.period) ?? PERIOD_META[0];

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isExpanded
                      ? 'border-slate-900 bg-slate-50/80'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {/* Summary Row */}
                  <div className="flex items-start gap-2 p-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedClassId(isExpanded ? null : item.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded-md"
                    >
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {item.subject.trim() || 'Untitled Activity'}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 font-tabular truncate">
                        <span>{catMeta.shortLabel}</span>
                        <span aria-hidden="true" className="mx-1 text-slate-300">
                          ·
                        </span>
                        <span>{periodMeta.label}</span>
                        {item.time.trim() ? (
                          <>
                            <span aria-hidden="true" className="mx-1 text-slate-300">
                              ·
                            </span>
                            <span>{item.time.trim()}</span>
                          </>
                        ) : null}
                      </div>
                      {(item.location.trim() || item.pickup.trim()) && !isExpanded ? (
                        <div className="mt-0.5 text-[11px] text-slate-500 truncate">
                          {item.location.trim() ? `@ ${item.location.trim()}` : ''}
                          {item.location.trim() && item.pickup.trim() ? ' · ' : ''}
                          {item.pickup.trim()}
                        </div>
                      ) : null}
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedClassId(isExpanded ? null : item.id)
                        }
                        aria-label={isExpanded ? 'Collapse class details' : 'Edit class details'}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClass(item.id)}
                        aria-label={`Remove ${item.subject || 'class'}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Inline Editor */}
                  {isExpanded ? (
                    <div className="px-3 pb-3 pt-2 border-t border-slate-200/80 space-y-2.5">
                      {/* Category Selector */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-medium text-slate-600 block">
                          Category
                        </span>
                        <div
                          role="group"
                          aria-label="Activity category"
                          className="grid grid-cols-3 gap-1 p-1 bg-slate-200/60 rounded-lg"
                        >
                          {(['school', 'tuition', 'cca'] as ActivityCategory[]).map(
                            (catKey) => {
                              const active = item.category === catKey;
                              return (
                                <button
                                  key={catKey}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() =>
                                    handleUpdateClass(item.id, { category: catKey })
                                  }
                                  className={`min-h-[30px] px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                                    active
                                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {CATEGORY_META[catKey].shortLabel}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>

                      {/* Time Slot Selector */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-medium text-slate-600 block">
                          Time Band
                        </span>
                        <div
                          role="group"
                          aria-label="Time of day band"
                          className="grid grid-cols-3 gap-1 p-1 bg-slate-200/60 rounded-lg"
                        >
                          {PERIOD_META.map((p) => {
                            const active = item.period === p.key;
                            const countInTarget = classes.filter(
                              (c) =>
                                c.day === item.day &&
                                c.period === p.key &&
                                c.id !== item.id
                            ).length;
                            const disabled = countInTarget >= MAX_CLASSES_PER_DAY_PERIOD;
                            return (
                              <button
                                key={p.key}
                                type="button"
                                aria-pressed={active}
                                disabled={disabled}
                                onClick={() =>
                                  handleUpdateClass(item.id, { period: p.key })
                                }
                                className={`min-h-[30px] px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-slate-900 ${
                                  active
                                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                {p.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Subject & Time Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label
                            htmlFor={`${item.id}-subject`}
                            className="text-[11px] font-medium text-slate-600 block"
                          >
                            Class / Activity
                          </label>
                          <input
                            id={`${item.id}-subject`}
                            type="text"
                            value={item.subject}
                            maxLength={44}
                            onChange={(e) =>
                              handleUpdateClass(item.id, { subject: e.target.value })
                            }
                            placeholder="Math Olympiad Tuition"
                            className={COMPACT_INPUT_CLASS}
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`${item.id}-time`}
                            className="text-[11px] font-medium text-slate-600 block"
                          >
                            Time
                          </label>
                          <input
                            id={`${item.id}-time`}
                            type="text"
                            value={item.time}
                            maxLength={28}
                            onChange={(e) =>
                              handleUpdateClass(item.id, { time: e.target.value })
                            }
                            placeholder="3:30 – 5:00 PM"
                            className={COMPACT_INPUT_CLASS}
                          />
                        </div>
                      </div>

                      {/* Location & Pickup Inputs */}
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <label
                            htmlFor={`${item.id}-location`}
                            className="text-[11px] font-medium text-slate-600 block"
                          >
                            Location / Venue
                          </label>
                          <input
                            id={`${item.id}-location`}
                            type="text"
                            value={item.location}
                            maxLength={40}
                            onChange={(e) =>
                              handleUpdateClass(item.id, { location: e.target.value })
                            }
                            placeholder="BrightMinds Hub, Rm 204"
                            className={COMPACT_INPUT_CLASS}
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`${item.id}-pickup`}
                            className="text-[11px] font-medium text-slate-600 block"
                          >
                            Drop-off / Pick-up Person
                          </label>
                          <input
                            id={`${item.id}-pickup`}
                            type="text"
                            value={item.pickup}
                            maxLength={42}
                            onChange={(e) =>
                              handleUpdateClass(item.id, { pickup: e.target.value })
                            }
                            placeholder="Drop: Mom · Pick: Dad"
                            className={COMPACT_INPUT_CLASS}
                          />
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Sheet Modules & Contacts */}
      <section aria-labelledby="section-modules" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-modules" className="text-xs font-semibold text-slate-900">
            3. Sheet Modules &amp; Contacts
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Optional sections
          </span>
        </div>

        {/* Toggle: Category Color Legend */}
        <label className="flex items-center justify-between gap-3 cursor-pointer py-0.5">
          <div className="min-w-0">
            <span className="text-xs font-medium text-slate-800 block">
              Category Color Legend
            </span>
            <span className="text-[11px] text-slate-500 block">
              Show School, Tuition &amp; CCA key above the grid
            </span>
          </div>
          <input
            type="checkbox"
            checked={showLegend}
            onChange={(e) => onUpdateField('showLegend', e.target.checked)}
            className="w-4 h-4 accent-slate-900 rounded cursor-pointer shrink-0"
          />
        </label>

        {/* Toggle + List: Weekly Packing & Reminders */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <label className="flex items-center justify-between gap-3 cursor-pointer py-0.5">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-800 block">
                Weekly Packing &amp; Reminders
              </span>
              <span className="text-[11px] text-slate-500 block">
                Checklist for uniforms, books, music &amp; gear
              </span>
            </div>
            <input
              type="checkbox"
              checked={showChecklist}
              onChange={(e) => onUpdateField('showChecklist', e.target.checked)}
              className="w-4 h-4 accent-slate-900 rounded cursor-pointer shrink-0"
            />
          </label>

          {showChecklist ? (
            <div className="space-y-2 pt-0.5">
              {checklistItems.map((item, idx) => (
                <div key={`chk-input-${idx}`} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={item}
                    maxLength={72}
                    aria-label={`Packing reminder ${idx + 1}`}
                    onChange={(e) => handleUpdateChecklistItem(idx, e.target.value)}
                    placeholder="e.g., Thu: Piano book & music folder"
                    className={COMPACT_INPUT_CLASS}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveChecklistItem(idx)}
                    aria-label={`Remove reminder ${idx + 1}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
              {checklistItems.length < MAX_CHECKLIST_ITEMS ? (
                <button
                  type="button"
                  onClick={handleAddChecklistItem}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Add Reminder ({checklistItems.length}/{MAX_CHECKLIST_ITEMS})
                  </span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Toggle + List: Pickup & Emergency Contacts */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <label className="flex items-center justify-between gap-3 cursor-pointer py-0.5">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-800 block">
                Pickup &amp; Emergency Contacts
              </span>
              <span className="text-[11px] text-slate-500 block">
                Quick-reference caretaker &amp; school office numbers
              </span>
            </div>
            <input
              type="checkbox"
              checked={showContacts}
              onChange={(e) => onUpdateField('showContacts', e.target.checked)}
              className="w-4 h-4 accent-slate-900 rounded cursor-pointer shrink-0"
            />
          </label>

          {showContacts ? (
            <div className="space-y-2 pt-0.5">
              {contacts.map((contact, idx) => (
                <div key={contact.id} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={contact.name}
                    maxLength={28}
                    aria-label={`Contact ${idx + 1} name`}
                    onChange={(e) =>
                      handleUpdateContact(contact.id, { name: e.target.value })
                    }
                    placeholder="Mom (Sarah)"
                    className={`${COMPACT_INPUT_CLASS} flex-1 min-w-0`}
                  />
                  <input
                    type="text"
                    value={contact.phone}
                    maxLength={22}
                    aria-label={`Contact ${idx + 1} phone`}
                    onChange={(e) =>
                      handleUpdateContact(contact.id, { phone: e.target.value })
                    }
                    placeholder="(555) 234-8910"
                    className={`${COMPACT_INPUT_CLASS} w-[132px] shrink-0 font-tabular`}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveContact(contact.id)}
                    aria-label={`Remove contact ${contact.name || idx + 1}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
              {contacts.length < MAX_CONTACTS ? (
                <button
                  type="button"
                  onClick={handleAddContact}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Add Contact ({contacts.length}/{MAX_CONTACTS})
                  </span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
