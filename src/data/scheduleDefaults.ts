import type { PaperSize, ThemeId } from '../types/print';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type TimePeriod = 'morning' | 'afternoon' | 'evening';

export type ActivityCategory = 'school' | 'tuition' | 'cca';

export interface ScheduleClassItem {
  id: string;
  day: DayKey;
  period: TimePeriod;
  category: ActivityCategory;
  subject: string;
  time: string;
  location: string;
  pickup: string;
}

export interface CaretakerContact {
  id: string;
  name: string;
  phone: string;
}

export interface ScheduleFormState extends Record<string, unknown> {
  title: string;
  subtitle: string;
  paperSize: PaperSize;
  themeId: ThemeId;
  includeWeekends: boolean;
  showLegend: boolean;
  showChecklist: boolean;
  showContacts: boolean;
  classes: ScheduleClassItem[];
  checklistItems: string[];
  contacts: CaretakerContact[];
}

export const TOOL_SLUG = 'kids-tuition-enrichment-schedule-maker';
export const TOOL_TITLE = 'Kids Tuition & Enrichment Schedule Maker';
export const TOOL_SUBTITLE =
  'Customize classes, color categories, pickup people & locations';

export const DAY_META: { key: DayKey; short: string; label: string; isWeekend: boolean }[] = [
  { key: 'mon', short: 'Mon', label: 'Monday', isWeekend: false },
  { key: 'tue', short: 'Tue', label: 'Tuesday', isWeekend: false },
  { key: 'wed', short: 'Wed', label: 'Wednesday', isWeekend: false },
  { key: 'thu', short: 'Thu', label: 'Thursday', isWeekend: false },
  { key: 'fri', short: 'Fri', label: 'Friday', isWeekend: false },
  { key: 'sat', short: 'Sat', label: 'Saturday', isWeekend: true },
  { key: 'sun', short: 'Sun', label: 'Sunday', isWeekend: true },
];

export const PERIOD_META: {
  key: TimePeriod;
  label: string;
  shortLabel: string;
  windowLabel: string;
}[] = [
  {
    key: 'morning',
    label: 'Morning',
    shortLabel: 'AM',
    windowLabel: 'Before 12:00 PM',
  },
  {
    key: 'afternoon',
    label: 'Afternoon',
    shortLabel: 'PM',
    windowLabel: '12:00 – 5:00 PM',
  },
  {
    key: 'evening',
    label: 'Evening',
    shortLabel: 'EVE',
    windowLabel: 'After 5:00 PM',
  },
];

export const CATEGORY_META: Record<
  ActivityCategory,
  {
    label: string;
    shortLabel: string;
    code: string;
    dotClass: string;
  }
> = {
  school: {
    label: 'School Classes',
    shortLabel: 'School',
    code: 'SCH',
    dotClass: 'bg-sky-600',
  },
  tuition: {
    label: 'Tuition & Tutoring',
    shortLabel: 'Tuition',
    code: 'TUI',
    dotClass: 'bg-amber-600',
  },
  cca: {
    label: 'CCAs & Enrichment',
    shortLabel: 'CCA',
    code: 'CCA',
    dotClass: 'bg-emerald-600',
  },
};

export const MAX_CLASSES_PER_DAY_PERIOD = 3;
export const MAX_CHECKLIST_ITEMS = 5;
export const MAX_CONTACTS = 4;

export const DEFAULT_CLASSES: ScheduleClassItem[] = [
  // Morning
  {
    id: 'cls-mon-am-1',
    day: 'mon',
    period: 'morning',
    category: 'school',
    subject: 'Oakridge Primary',
    time: '8:00 – 2:30 PM',
    location: 'Main Campus, Rm 4B',
    pickup: 'Drop: Mom · Pick: Bus #4',
  },
  {
    id: 'cls-tue-am-1',
    day: 'tue',
    period: 'morning',
    category: 'school',
    subject: 'Oakridge Primary',
    time: '8:00 – 2:30 PM',
    location: 'Main Campus, Rm 4B',
    pickup: 'Drop: Dad · Pick: Mom',
  },
  {
    id: 'cls-wed-am-1',
    day: 'wed',
    period: 'morning',
    category: 'school',
    subject: 'Oakridge Primary',
    time: '8:00 – 2:30 PM',
    location: 'Main Campus, Rm 4B',
    pickup: 'Drop: Mom · Pick: Bus #4',
  },
  {
    id: 'cls-thu-am-1',
    day: 'thu',
    period: 'morning',
    category: 'school',
    subject: 'Oakridge Primary',
    time: '8:00 – 2:30 PM',
    location: 'Main Campus, Rm 4B',
    pickup: 'Drop: Dad · Pick: Grandma',
  },
  {
    id: 'cls-fri-am-1',
    day: 'fri',
    period: 'morning',
    category: 'school',
    subject: 'Oakridge Primary',
    time: '8:00 – 2:30 PM',
    location: 'Main Campus, Rm 4B',
    pickup: 'Drop: Mom · Pick: Dad',
  },
  {
    id: 'cls-sat-am-1',
    day: 'sat',
    period: 'morning',
    category: 'tuition',
    subject: 'Math Olympiad',
    time: '9:30 – 11:00 AM',
    location: 'BrightMinds Hub, #03-12',
    pickup: 'Dad (Drop & Pick)',
  },
  {
    id: 'cls-sun-am-1',
    day: 'sun',
    period: 'morning',
    category: 'cca',
    subject: 'Junior Swim Squad',
    time: '9:00 – 10:15 AM',
    location: 'Westside Aquatics',
    pickup: 'Mom (Drop & Pick)',
  },

  // Afternoon
  {
    id: 'cls-mon-pm-1',
    day: 'mon',
    period: 'afternoon',
    category: 'tuition',
    subject: 'English Writing',
    time: '3:30 – 5:00 PM',
    location: 'Apex Study Ctr, Rm 2',
    pickup: 'Grandma (Drop & Pick)',
  },
  {
    id: 'cls-tue-pm-1',
    day: 'tue',
    period: 'afternoon',
    category: 'cca',
    subject: 'Robotics Club CCA',
    time: '3:00 – 4:30 PM',
    location: 'School STEM Lab',
    pickup: 'Pick: Mom (Gate B)',
  },
  {
    id: 'cls-wed-pm-1',
    day: 'wed',
    period: 'afternoon',
    category: 'tuition',
    subject: 'Science Lab Prep',
    time: '3:45 – 5:15 PM',
    location: 'BrightMinds Hub, #03-12',
    pickup: 'Drop: Grandma · Pick: Dad',
  },
  {
    id: 'cls-thu-pm-1',
    day: 'thu',
    period: 'afternoon',
    category: 'cca',
    subject: 'Piano Lesson',
    time: '4:00 – 4:45 PM',
    location: 'Harmony Studio, Suite 5',
    pickup: 'Grandma (Drop & Pick)',
  },
  {
    id: 'cls-fri-pm-1',
    day: 'fri',
    period: 'afternoon',
    category: 'cca',
    subject: 'Youth Soccer CCA',
    time: '3:15 – 4:45 PM',
    location: 'North Field Pitch 2',
    pickup: 'Pick: Dad (East Lot)',
  },
  {
    id: 'cls-sat-pm-1',
    day: 'sat',
    period: 'afternoon',
    category: 'cca',
    subject: 'Sketch & Watercolor',
    time: '2:00 – 3:30 PM',
    location: 'Oak Art Loft',
    pickup: 'Mom (Drop & Pick)',
  },

  // Evening
  {
    id: 'cls-mon-eve-1',
    day: 'mon',
    period: 'evening',
    category: 'cca',
    subject: 'Piano Practice',
    time: '6:30 – 7:00 PM',
    location: 'Home Study Room',
    pickup: 'Supervised: Mom',
  },
  {
    id: 'cls-wed-eve-1',
    day: 'wed',
    period: 'evening',
    category: 'tuition',
    subject: 'Mandarin Reading',
    time: '6:00 – 7:00 PM',
    location: 'Online (Ms. Chen)',
    pickup: 'Home Desk · Dad',
  },
  {
    id: 'cls-thu-eve-1',
    day: 'thu',
    period: 'evening',
    category: 'tuition',
    subject: 'Math Review Drills',
    time: '6:15 – 7:00 PM',
    location: 'Home Study Room',
    pickup: 'Supervised: Dad',
  },
];

export const DEFAULT_CHECKLIST_ITEMS: string[] = [
  'Mon & Wed: Tuition workbooks, highlighter & spelling list',
  'Tue: Robotics kit & charged tablet (leave at STEM Lab)',
  'Thu: Piano Grade 3 book & metronome folder',
  'Fri: Soccer cleats, shin guards & extra water bottle',
  'Sun: Swimsuit, goggles, swim cap & microfiber towel',
];

export const DEFAULT_CONTACTS: CaretakerContact[] = [
  { id: 'ct-1', name: 'Mom (Sarah)', phone: '(555) 234-8910' },
  { id: 'ct-2', name: 'Dad (David)', phone: '(555) 234-8912' },
  { id: 'ct-3', name: 'Grandma Lin', phone: '(555) 401-6628' },
  { id: 'ct-4', name: 'Oakridge Office', phone: '(555) 890-1120' },
];

export const DEFAULT_SCHEDULE_STATE: ScheduleFormState = {
  title: "Maya's Weekly Schedule",
  subtitle: 'Grade 4 · Spring Term 2026 · School, Tuition & CCAs',
  paperSize: 'letter',
  themeId: 'ink-saver',
  includeWeekends: true,
  showLegend: true,
  showChecklist: true,
  showContacts: true,
  classes: DEFAULT_CLASSES,
  checklistItems: DEFAULT_CHECKLIST_ITEMS,
  contacts: DEFAULT_CONTACTS,
};

const VALID_DAYS = new Set<DayKey>(DAY_META.map((d) => d.key));
const VALID_PERIODS = new Set<TimePeriod>(PERIOD_META.map((p) => p.key));
const VALID_CATEGORIES = new Set<ActivityCategory>(['school', 'tuition', 'cca']);
const VALID_THEMES = new Set<ThemeId>([
  'ink-saver',
  'pastel-classroom',
  'warm-terracotta',
  'classic-academy',
]);

export function sanitizeScheduleState(
  raw: Record<string, unknown>,
  defaults: ScheduleFormState
): ScheduleFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 80) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 110) : defaults.subtitle;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEMES.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  const includeWeekends =
    typeof raw.includeWeekends === 'boolean'
      ? raw.includeWeekends
      : defaults.includeWeekends;
  const showLegend =
    typeof raw.showLegend === 'boolean' ? raw.showLegend : defaults.showLegend;
  const showChecklist =
    typeof raw.showChecklist === 'boolean'
      ? raw.showChecklist
      : defaults.showChecklist;
  const showContacts =
    typeof raw.showContacts === 'boolean' ? raw.showContacts : defaults.showContacts;

  let classes = defaults.classes;
  if (Array.isArray(raw.classes)) {
    const sanitized: ScheduleClassItem[] = [];
    const seenIds = new Set<string>();
    for (let i = 0; i < raw.classes.length && sanitized.length < 60; i += 1) {
      const item = raw.classes[i];
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const day =
        typeof rec.day === 'string' && VALID_DAYS.has(rec.day as DayKey)
          ? (rec.day as DayKey)
          : null;
      const period =
        typeof rec.period === 'string' && VALID_PERIODS.has(rec.period as TimePeriod)
          ? (rec.period as TimePeriod)
          : null;
      const category =
        typeof rec.category === 'string' &&
        VALID_CATEGORIES.has(rec.category as ActivityCategory)
          ? (rec.category as ActivityCategory)
          : 'tuition';
      if (!day || !period) continue;

      const rawId =
        typeof rec.id === 'string' && rec.id.trim().length > 0
          ? rec.id.trim().slice(0, 40)
          : `cls-restored-${i}`;
      const id = seenIds.has(rawId) ? `${rawId}-${i}` : rawId;
      seenIds.add(id);

      sanitized.push({
        id,
        day,
        period,
        category,
        subject: typeof rec.subject === 'string' ? rec.subject.slice(0, 44) : '',
        time: typeof rec.time === 'string' ? rec.time.slice(0, 28) : '',
        location: typeof rec.location === 'string' ? rec.location.slice(0, 40) : '',
        pickup: typeof rec.pickup === 'string' ? rec.pickup.slice(0, 42) : '',
      });
    }
    classes = sanitized;
  }

  let checklistItems = defaults.checklistItems;
  if (Array.isArray(raw.checklistItems)) {
    checklistItems = raw.checklistItems
      .filter((entry): entry is string => typeof entry === 'string')
      .slice(0, MAX_CHECKLIST_ITEMS)
      .map((entry) => entry.slice(0, 72));
  }

  let contacts = defaults.contacts;
  if (Array.isArray(raw.contacts)) {
    const sanitizedContacts: CaretakerContact[] = [];
    for (let i = 0; i < raw.contacts.length && sanitizedContacts.length < MAX_CONTACTS; i += 1) {
      const entry = raw.contacts[i];
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      sanitizedContacts.push({
        id:
          typeof rec.id === 'string' && rec.id.trim().length > 0
            ? rec.id.trim().slice(0, 32)
            : `ct-${i + 1}`,
        name: typeof rec.name === 'string' ? rec.name.slice(0, 28) : '',
        phone: typeof rec.phone === 'string' ? rec.phone.slice(0, 22) : '',
      });
    }
    contacts = sanitizedContacts;
  }

  return {
    title,
    subtitle,
    paperSize,
    themeId,
    includeWeekends,
    showLegend,
    showChecklist,
    showContacts,
    classes,
    checklistItems,
    contacts,
  };
}

export function createItemId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
