import React from 'react';
import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';
import {
  CATEGORY_META,
  DAY_META,
  PERIOD_META,
  type ActivityCategory,
  type CaretakerContact,
  type DayKey,
  type ScheduleClassItem,
  type TimePeriod,
} from '../data/scheduleDefaults';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white grid with monochrome category tags',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#737373]'],
  },
  {
    id: 'pastel-classroom',
    name: 'Pastel Classroom',
    description: 'Soft sky, peach & sage activity blocks on chalk white',
    isPro: true,
    swatchClasses: ['bg-[#DBEAFE]', 'bg-[#FFEDD5]', 'bg-[#DCFCE7]'],
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    description: 'Warm sand paper with terracotta header & earth tones',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#5B6B44]'],
  },
  {
    id: 'classic-academy',
    name: 'Classic Academy',
    description: 'Navy double-rule border with classic serif & gold trim',
    isPro: true,
    swatchClasses: ['bg-[#1B365D]', 'bg-[#7C2D3B]', 'bg-[#A6864B]'],
  },
];

interface CategoryPalette {
  cardFill: string;
  cardStroke: string;
  titleFill: string;
  metaFill: string;
  badgeFill: string;
  badgeStroke: string;
  badgeText: string;
  swatchFill: string;
  swatchStroke: string;
}

interface ScheduleThemePalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
  innerFrameStroke: string | null;
  accentStroke: string;
  gridDivider: string;
  periodBarFill: string;
  periodBarText: string;
  periodSubText: string;
  dayHeaderFill: string;
  dayHeaderText: string;
  weekendHeaderFill: string;
  headingFill: string;
  subtitleFill: string;
  mutedTextFill: string;
  sectionLabelFill: string;
  checkboxStroke: string;
  headerBandFill: string | null;
  headerBandText: string | null;
  headerBandSubText: string | null;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  cardRadius: number;
  categories: Record<ActivityCategory, CategoryPalette>;
}

const THEME_PALETTES: Record<ThemeId, ScheduleThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#111111',
    frameWidth: 0.9,
    innerFrameStroke: null,
    accentStroke: '#111111',
    gridDivider: '#D4D4D8',
    periodBarFill: '#F4F4F5',
    periodBarText: '#111111',
    periodSubText: '#52525B',
    dayHeaderFill: '#FFFFFF',
    dayHeaderText: '#111111',
    weekendHeaderFill: '#FAFAFA',
    headingFill: '#111111',
    subtitleFill: '#52525B',
    mutedTextFill: '#6B7280',
    sectionLabelFill: '#111111',
    checkboxStroke: '#27272A',
    headerBandFill: null,
    headerBandText: null,
    headerBandSubText: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    cardRadius: 2.5,
    categories: {
      school: {
        cardFill: '#FFFFFF',
        cardStroke: '#71717A',
        titleFill: '#111111',
        metaFill: '#3F3F46',
        badgeFill: '#FFFFFF',
        badgeStroke: '#111111',
        badgeText: '#111111',
        swatchFill: '#FFFFFF',
        swatchStroke: '#111111',
      },
      tuition: {
        cardFill: '#FAFAFA',
        cardStroke: '#52525B',
        titleFill: '#111111',
        metaFill: '#3F3F46',
        badgeFill: '#E4E4E7',
        badgeStroke: '#52525B',
        badgeText: '#111111',
        swatchFill: '#D4D4D8',
        swatchStroke: '#3F3F46',
      },
      cca: {
        cardFill: '#FFFFFF',
        cardStroke: '#18181B',
        titleFill: '#111111',
        metaFill: '#3F3F46',
        badgeFill: '#18181B',
        badgeStroke: '#18181B',
        badgeText: '#FFFFFF',
        swatchFill: '#18181B',
        swatchStroke: '#18181B',
      },
    },
  },
  'pastel-classroom': {
    pageFill: '#FDFCF9',
    frameStroke: '#CBD5E1',
    frameWidth: 0.9,
    innerFrameStroke: null,
    accentStroke: '#64748B',
    gridDivider: '#E2E8F0',
    periodBarFill: '#F1F5F9',
    periodBarText: '#1E293B',
    periodSubText: '#64748B',
    dayHeaderFill: '#F8FAFC',
    dayHeaderText: '#0F172A',
    weekendHeaderFill: '#F1F5F9',
    headingFill: '#1E293B',
    subtitleFill: '#475569',
    mutedTextFill: '#64748B',
    sectionLabelFill: '#1E293B',
    checkboxStroke: '#64748B',
    headerBandFill: null,
    headerBandText: null,
    headerBandSubText: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    cardRadius: 4,
    categories: {
      school: {
        cardFill: '#EFF6FF',
        cardStroke: '#93C5FD',
        titleFill: '#1E3A8A',
        metaFill: '#3B5998',
        badgeFill: '#DBEAFE',
        badgeStroke: '#93C5FD',
        badgeText: '#1D4ED8',
        swatchFill: '#BFDBFE',
        swatchStroke: '#60A5FA',
      },
      tuition: {
        cardFill: '#FFF7ED',
        cardStroke: '#FDBA74',
        titleFill: '#9A3412',
        metaFill: '#92400E',
        badgeFill: '#FFEDD5',
        badgeStroke: '#FDBA74',
        badgeText: '#C2410C',
        swatchFill: '#FED7AA',
        swatchStroke: '#FB923C',
      },
      cca: {
        cardFill: '#F0FDF4',
        cardStroke: '#86EFAC',
        titleFill: '#14532D',
        metaFill: '#166534',
        badgeFill: '#DCFCE7',
        badgeStroke: '#86EFAC',
        badgeText: '#15803D',
        swatchFill: '#BBF7D0',
        swatchStroke: '#4ADE80',
      },
    },
  },
  'warm-terracotta': {
    pageFill: '#FAF5EE',
    frameStroke: '#C66B4E',
    frameWidth: 1.1,
    innerFrameStroke: null,
    accentStroke: '#C66B4E',
    gridDivider: '#E4D5C7',
    periodBarFill: '#F1E6D9',
    periodBarText: '#4A342A',
    periodSubText: '#84695A',
    dayHeaderFill: '#F6EDE3',
    dayHeaderText: '#3A2B24',
    weekendHeaderFill: '#EFE3D5',
    headingFill: '#3A2B24',
    subtitleFill: '#785B4C',
    mutedTextFill: '#8B7062',
    sectionLabelFill: '#4A342A',
    checkboxStroke: '#A0624C',
    headerBandFill: '#C66B4E',
    headerBandText: '#FAF5EE',
    headerBandSubText: '#F4DFD5',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    cardRadius: 3.5,
    categories: {
      school: {
        cardFill: '#F0F3F5',
        cardStroke: '#B5C2CC',
        titleFill: '#2A3F52',
        metaFill: '#4E6272',
        badgeFill: '#DFE7EC',
        badgeStroke: '#B5C2CC',
        badgeText: '#2A3F52',
        swatchFill: '#C8D6E0',
        swatchStroke: '#7A92A5',
      },
      tuition: {
        cardFill: '#F8EAE4',
        cardStroke: '#DFA995',
        titleFill: '#7D3520',
        metaFill: '#8F4D39',
        badgeFill: '#F0D5CA',
        badgeStroke: '#D89780',
        badgeText: '#7D3520',
        swatchFill: '#E3B09D',
        swatchStroke: '#C66B4E',
      },
      cca: {
        cardFill: '#EFF3E8',
        cardStroke: '#B8C6A2',
        titleFill: '#364A26',
        metaFill: '#516640',
        badgeFill: '#E1E9D4',
        badgeStroke: '#A7B88E',
        badgeText: '#364A26',
        swatchFill: '#C5D4AE',
        swatchStroke: '#6D8152',
      },
    },
  },
  'classic-academy': {
    pageFill: '#FFFFFF',
    frameStroke: '#1B365D',
    frameWidth: 1.4,
    innerFrameStroke: '#1B365D',
    accentStroke: '#A6864B',
    gridDivider: '#D8DEE9',
    periodBarFill: '#F4F6FA',
    periodBarText: '#1B365D',
    periodSubText: '#5C6F8C',
    dayHeaderFill: '#FFFFFF',
    dayHeaderText: '#1B365D',
    weekendHeaderFill: '#F8F9FC',
    headingFill: '#1B365D',
    subtitleFill: '#495D7A',
    mutedTextFill: '#62748E',
    sectionLabelFill: '#1B365D',
    checkboxStroke: '#1B365D',
    headerBandFill: null,
    headerBandText: null,
    headerBandSubText: null,
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
    cardRadius: 2,
    categories: {
      school: {
        cardFill: '#F3F6FA',
        cardStroke: '#8EA3C2',
        titleFill: '#1B365D',
        metaFill: '#3B5275',
        badgeFill: '#E2E9F3',
        badgeStroke: '#8EA3C2',
        badgeText: '#1B365D',
        swatchFill: '#1B365D',
        swatchStroke: '#1B365D',
      },
      tuition: {
        cardFill: '#FBF4F5',
        cardStroke: '#CFA1AA',
        titleFill: '#7C2D3B',
        metaFill: '#8A4552',
        badgeFill: '#F3E2E5',
        badgeStroke: '#CFA1AA',
        badgeText: '#7C2D3B',
        swatchFill: '#7C2D3B',
        swatchStroke: '#7C2D3B',
      },
      cca: {
        cardFill: '#F3F8F5',
        cardStroke: '#92B8A1',
        titleFill: '#1F5138',
        metaFill: '#38674F',
        badgeFill: '#E2EFE7',
        badgeStroke: '#92B8A1',
        badgeText: '#1F5138',
        swatchFill: '#1F5138',
        swatchStroke: '#1F5138',
      },
    },
  },
};

function estimateTextWidth(text: string, fontSize: number, isBold: boolean): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if ('iltfjI1!|.,:;\'"` '.includes(ch)) {
      units += 0.3;
    } else if ('mwMW@%&'.includes(ch)) {
      units += 0.82;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.66;
    } else {
      units += 0.52;
    }
  }
  return units * fontSize * (isBold ? 1.08 : 1);
}

function truncateToWidth(
  text: string,
  maxWidthPt: number,
  fontSize: number,
  isBold: boolean
): string {
  const cleaned = text.trim();
  if (!cleaned) return '';
  if (estimateTextWidth(cleaned, fontSize, isBold) <= maxWidthPt) {
    return cleaned;
  }
  const ellipsis = '…';
  let result = cleaned;
  while (
    result.length > 1 &&
    estimateTextWidth(`${result}${ellipsis}`, fontSize, isBold) > maxWidthPt
  ) {
    result = result.slice(0, -1);
  }
  return `${result.trimEnd()}${ellipsis}`;
}

function wrapTextToLines(
  text: string,
  maxWidthPt: number,
  fontSize: number,
  isBold: boolean,
  maxLines: number
): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned || maxLines <= 0) return [];
  if (maxLines === 1) {
    return [truncateToWidth(cleaned, maxWidthPt, fontSize, isBold)];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, fontSize, isBold) <= maxWidthPt) {
      current = candidate;
    } else {
      if (!current) {
        lines.push(truncateToWidth(word, maxWidthPt, fontSize, isBold));
      } else {
        lines.push(current);
        current = word;
      }
      if (lines.length === maxLines - 1) {
        const remaining = current
          ? [current, ...words.slice(i + 1)].join(' ')
          : words.slice(i + 1).join(' ');
        if (remaining) {
          lines.push(truncateToWidth(remaining, maxWidthPt, fontSize, isBold));
        }
        return lines;
      }
    }
  }

  if (current) {
    lines.push(truncateToWidth(current, maxWidthPt, fontSize, isBold));
  }
  return lines.slice(0, maxLines);
}

export interface ScheduleCanvasProps {
  title: string;
  subtitle: string;
  paper: PaperConfig;
  themeId: ThemeId;
  includeWeekends: boolean;
  showLegend: boolean;
  showChecklist: boolean;
  showContacts: boolean;
  classes: ScheduleClassItem[];
  checklistItems: string[];
  contacts: CaretakerContact[];
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ScheduleCanvas({
  title,
  subtitle,
  paper,
  themeId,
  includeWeekends,
  showLegend,
  showChecklist,
  showContacts,
  classes,
  checklistItems,
  contacts,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ScheduleCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const contentPadX = themeId === 'classic-academy' ? 14 : 12;
  const contentX = innerX + contentPadX;
  const contentW = innerW - contentPadX * 2;

  const visibleDays = includeWeekends ? DAY_META : DAY_META.filter((d) => !d.isWeekend);
  const colCount = visibleDays.length;
  const isCompactWeek = colCount === 7;

  const displayTitle = truncateToWidth(
    title || "Kids' Weekly Schedule",
    contentW - 10,
    themeId === 'classic-academy' ? 20 : 18.5,
    true
  );
  const displaySubtitle = truncateToWidth(
    subtitle || 'School, Tuition & Enrichment Timetable',
    contentW - 10,
    9.5,
    false
  );

  // Header & Legend Geometry
  const isBandedHeader = themeId === 'warm-terracotta' && palette.headerBandFill !== null;
  const isCenteredHeader = themeId === 'classic-academy';
  const headerHeight = isBandedHeader ? 54 : isCenteredHeader ? 56 : 50;
  const legendHeight = showLegend ? 22 : 0;
  const gridTopY = innerY + headerHeight + (showLegend ? legendHeight + 4 : 6);

  // Footer Geometry
  const footerHeight = 18;
  const footerBaselineY = innerY + innerH - 7;

  // Bottom Auxiliary Modules Geometry
  const activeChecklist = showChecklist
    ? checklistItems.map((item) => item.trim()).filter(Boolean)
    : [];
  const activeContacts = showContacts
    ? contacts.filter((c) => c.name.trim() || c.phone.trim())
    : [];

  const hasChecklistBlock = showChecklist;
  const hasContactsBlock = showContacts;
  const hasBothBottom = hasChecklistBlock && hasContactsBlock;
  const hasAnyBottom = hasChecklistBlock || hasContactsBlock;

  const bottomModuleHeight = hasBothBottom
    ? 98
    : hasChecklistBlock
      ? 68
      : hasContactsBlock
        ? 58
        : 0;
  const bottomGap = hasAnyBottom ? 10 : 0;
  const bottomModuleTopY = innerY + innerH - footerHeight - bottomModuleHeight;
  const gridBottomY = bottomModuleTopY - bottomGap;

  // Grid Column Geometry
  const dayHeaderH = 20;
  const periodBarH = 14;
  const periodGapY = 5;
  const colW = contentW / colCount;
  const cardInsetX = isCompactWeek ? 2.5 : 3.5;

  // Group classes by period -> day
  const classesByPeriodDay: Record<TimePeriod, Record<DayKey, ScheduleClassItem[]>> = {
    morning: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
    afternoon: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
    evening: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
  };

  for (const item of classes) {
    classesByPeriodDay[item.period][item.day].push(item);
  }

  // Compute proportional height for each time-of-day band based on peak items per band
  const totalBandsAreaH = Math.max(
    180,
    gridBottomY - (gridTopY + dayHeaderH) - periodGapY * 2
  );
  const totalBodyAreaH = totalBandsAreaH - periodBarH * PERIOD_META.length;

  const bandMaxCounts = PERIOD_META.map((period) => {
    let maxInBand = 0;
    for (const day of visibleDays) {
      const count = classesByPeriodDay[period.key][day.key].length;
      if (count > maxInBand) maxInBand = count;
    }
    return maxInBand;
  });

  // Weight each band so populated bands expand naturally while empty bands keep room for handwriting
  const bandWeights = bandMaxCounts.map((count) => {
    if (count === 0) return 0.72;
    if (count === 1) return 1.05;
    if (count === 2) return 1.72;
    return 2.25;
  });
  const totalWeight = bandWeights.reduce((sum, w) => sum + w, 0);
  const bandBodyHeights = bandWeights.map((w) => (totalBodyAreaH * w) / totalWeight);

  let runningBandY = gridTopY + dayHeaderH;
  const bandLayouts = PERIOD_META.map((period, idx) => {
    const y = runningBandY;
    const bodyH = bandBodyHeights[idx];
    const totalH = periodBarH + bodyH;
    runningBandY += totalH + periodGapY;
    return {
      period,
      y,
      bodyY: y + periodBarH,
      bodyH,
      totalH,
      maxCount: bandMaxCounts[idx],
    };
  });

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Typography scale for cards (adapts cleanly to 5-day vs 7-day width)
  const subjectFontSize = isCompactWeek ? 6.8 : 7.8;
  const timeFontSize = isCompactWeek ? 5.7 : 6.4;
  const detailFontSize = isCompactWeek ? 5.6 : 6.3;
  const badgeFontSize = isCompactWeek ? 4.9 : 5.4;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - Weekly Schedule`}
      >
        {/* Full-bleed flat paper surface */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Safe Margin Frame (36 pt inset on all sides) */}
        <rect
          x={innerX}
          y={innerY}
          width={innerW}
          height={innerH}
          fill="none"
          stroke={palette.frameStroke}
          strokeWidth={palette.frameWidth}
        />

        {/* Classic Academy double-rule inner frame */}
        {palette.innerFrameStroke ? (
          <rect
            x={innerX + 3.5}
            y={innerY + 3.5}
            width={innerW - 7}
            height={innerH - 7}
            fill="none"
            stroke={palette.innerFrameStroke}
            strokeWidth={0.5}
          />
        ) : null}

        {/* Sheet Header */}
        {isBandedHeader ? (
          <g>
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={headerHeight}
              fill={palette.headerBandFill ?? '#C66B4E'}
            />
            <text
              x={contentX}
              y={innerY + 26}
              fill={palette.headerBandText ?? '#FAF5EE'}
              fontFamily={palette.titleFont}
              fontSize={18.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={contentX}
              y={innerY + 42}
              fill={palette.headerBandSubText ?? '#F4DFD5'}
              fontFamily={palette.bodyFont}
              fontSize={9.2}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
          </g>
        ) : isCenteredHeader ? (
          <g>
            <text
              x={centerX}
              y={innerY + 27}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={20}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={centerX}
              y={innerY + 43}
              fill={palette.subtitleFill}
              fontFamily={palette.bodyFont}
              fontSize={9}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
            <line
              x1={contentX + 70}
              y1={innerY + 51}
              x2={contentX + contentW - 70}
              y2={innerY + 51}
              stroke={palette.accentStroke}
              strokeWidth={0.75}
            />
          </g>
        ) : (
          <g>
            <text
              x={contentX}
              y={innerY + 25}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={18.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={contentX}
              y={innerY + 40}
              fill={palette.subtitleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.2}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
            <line
              x1={contentX}
              y1={innerY + headerHeight - 1}
              x2={contentX + contentW}
              y2={innerY + headerHeight - 1}
              stroke={palette.gridDivider}
              strokeWidth={0.75}
            />
          </g>
        )}

        {/* Optional Category Color Legend */}
        {showLegend ? (
          <g>
            {(() => {
              const legendY = innerY + headerHeight + 13;
              const legendKeys: ActivityCategory[] = ['school', 'tuition', 'cca'];
              const itemWidth = 136;
              const startX = isCenteredHeader
                ? centerX - (itemWidth * legendKeys.length) / 2 + 12
                : contentX;

              return (
                <>
                  {legendKeys.map((catKey, idx) => {
                    const catMeta = CATEGORY_META[catKey];
                    const catPalette = palette.categories[catKey];
                    const itemX = startX + idx * itemWidth;

                    return (
                      <g key={catKey}>
                        <rect
                          x={itemX}
                          y={legendY - 7.5}
                          width={16}
                          height={9}
                          rx={1.5}
                          fill={catPalette.badgeFill}
                          stroke={catPalette.badgeStroke}
                          strokeWidth={0.65}
                        />
                        <text
                          x={itemX + 8}
                          y={legendY - 1}
                          fill={catPalette.badgeText}
                          fontFamily={palette.bodyFont}
                          fontSize={4.8}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {catMeta.code}
                        </text>
                        <text
                          x={itemX + 21}
                          y={legendY - 0.5}
                          fill={palette.headingFill}
                          fontFamily={palette.bodyFont}
                          fontSize={7.8}
                          fontWeight={600}
                          dominantBaseline="alphabetic"
                        >
                          {catMeta.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Subtle notation key on right when space allows */}
                  {!isCenteredHeader ? (
                    <text
                      x={contentX + contentW}
                      y={legendY - 0.5}
                      fill={palette.mutedTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={7}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      @ Venue  ·  Pickup / Drop-off
                    </text>
                  ) : null}
                </>
              );
            })()}
          </g>
        ) : null}

        {/* Day Column Header Row */}
        <g>
          {visibleDays.map((day, idx) => {
            const x = contentX + idx * colW;
            const fill = day.isWeekend ? palette.weekendHeaderFill : palette.dayHeaderFill;
            return (
              <g key={day.key}>
                <rect
                  x={x}
                  y={gridTopY}
                  width={colW}
                  height={dayHeaderH}
                  fill={fill}
                />
                <text
                  x={x + colW / 2}
                  y={gridTopY + 13}
                  fill={palette.dayHeaderText}
                  fontFamily={palette.bodyFont}
                  fontSize={isCompactWeek ? 8 : 8.8}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isCompactWeek ? day.short.toUpperCase() : day.label}
                </text>
                {idx > 0 ? (
                  <line
                    x1={x}
                    y1={gridTopY + 3}
                    x2={x}
                    y2={gridTopY + dayHeaderH - 3}
                    stroke={palette.gridDivider}
                    strokeWidth={0.5}
                  />
                ) : null}
              </g>
            );
          })}
          <line
            x1={contentX}
            y1={gridTopY}
            x2={contentX + contentW}
            y2={gridTopY}
            stroke={palette.frameStroke}
            strokeWidth={0.7}
          />
          <line
            x1={contentX}
            y1={gridTopY + dayHeaderH}
            x2={contentX + contentW}
            y2={gridTopY + dayHeaderH}
            stroke={palette.frameStroke}
            strokeWidth={0.7}
          />
        </g>

        {/* Time-of-Day Banded Weekly Schedule Grid */}
        {bandLayouts.map(({ period, y, bodyY, bodyH }) => {
          return (
            <g key={period.key}>
              {/* Horizontal Period Sub-Header Strip */}
              <rect
                x={contentX}
                y={y}
                width={contentW}
                height={periodBarH}
                fill={palette.periodBarFill}
              />
              <text
                x={contentX + 6}
                y={y + 10}
                fill={palette.periodBarText}
                fontFamily={palette.bodyFont}
                fontSize={7.2}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {period.label.toUpperCase()}
              </text>
              <text
                x={contentX + contentW - 6}
                y={y + 10}
                fill={palette.periodSubText}
                fontFamily={palette.bodyFont}
                fontSize={6.5}
                fontWeight={400}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {period.windowLabel}
              </text>

              {/* Hairline vertical column separators inside band body */}
              {visibleDays.map((day, dayIdx) => {
                const colX = contentX + dayIdx * colW;
                const dayItems = classesByPeriodDay[period.key][day.key];

                const padTop = 3.5;
                const padBottom = 3.5;
                const cardGapY = 3.5;
                const usableH = Math.max(20, bodyH - padTop - padBottom);
                const cardW = colW - cardInsetX * 2;
                const innerTextW = cardW - 7;

                // Measure & fit cards cleanly within usableH
                const itemCount = dayItems.length;
                const maxSlotH =
                  itemCount > 0
                    ? (usableH - cardGapY * (itemCount - 1)) / itemCount
                    : usableH;

                const isUltraTight = maxSlotH < 44;
                const cardPadTop = isUltraTight ? 3.5 : 5;
                const cardPadBottom = isUltraTight ? 3 : 4.5;
                const lineGapSubject = isUltraTight ? 7.6 : isCompactWeek ? 8.3 : 9.4;
                const lineGapDetail = isUltraTight ? 6.8 : isCompactWeek ? 7.5 : 8.4;

                let currentCardY = bodyY + padTop;

                return (
                  <g key={`${period.key}-${day.key}`}>
                    {/* Subtle opaque flat weekend column tint (Pro themes only) */}
                    {day.isWeekend && themeId !== 'ink-saver' ? (
                      <rect
                        x={colX}
                        y={bodyY}
                        width={colW}
                        height={bodyH}
                        fill={
                          themeId === 'warm-terracotta'
                            ? '#F5ECE2'
                            : themeId === 'classic-academy'
                              ? '#FAFBFD'
                              : '#F7F9FC'
                        }
                      />
                    ) : null}

                    {/* Vertical hairline divider */}
                    {dayIdx > 0 ? (
                      <line
                        x1={colX}
                        y1={bodyY}
                        x2={colX}
                        y2={bodyY + bodyH}
                        stroke={palette.gridDivider}
                        strokeWidth={0.5}
                      />
                    ) : null}

                    {/* Render each class card in this day/period slot */}
                    {dayItems.map((item) => {
                      const catPal = palette.categories[item.category];
                      const catCode = CATEGORY_META[item.category].code;

                      const badgeW = isCompactWeek ? 15.5 : 18;
                      const badgeH = isCompactWeek ? 8 : 9;
                      const timeMaxW = Math.max(22, innerTextW - badgeW - 3);
                      const timeText = truncateToWidth(
                        item.time || 'TBD',
                        timeMaxW,
                        timeFontSize,
                        true
                      );

                      const allowTwoSubjectLines = !isUltraTight && maxSlotH >= 54;
                      const subjectLines = wrapTextToLines(
                        item.subject || 'Untitled Activity',
                        innerTextW,
                        subjectFontSize,
                        true,
                        allowTwoSubjectLines ? 2 : 1
                      );

                      const hasLocation = item.location.trim().length > 0;
                      const hasPickup = item.pickup.trim().length > 0;
                      const allowTwoMetaLines = !isUltraTight && maxSlotH >= 74;

                      const locationLines = hasLocation
                        ? wrapTextToLines(
                            `@ ${item.location.trim()}`,
                            innerTextW,
                            detailFontSize,
                            false,
                            allowTwoMetaLines && subjectLines.length === 1 ? 2 : 1
                          )
                        : [];

                      const pickupLines = hasPickup
                        ? wrapTextToLines(
                            item.pickup.trim(),
                            innerTextW,
                            detailFontSize,
                            false,
                            allowTwoMetaLines && locationLines.length <= 1 ? 2 : 1
                          )
                        : [];

                      const metaRowH = isUltraTight ? 9 : 11;
                      const subjectBlockH = subjectLines.length * lineGapSubject;
                      const locationBlockH =
                        locationLines.length > 0
                          ? 2.5 + locationLines.length * lineGapDetail
                          : 0;
                      const pickupBlockH =
                        pickupLines.length > 0
                          ? 2 + pickupLines.length * lineGapDetail
                          : 0;

                      const naturalH =
                        cardPadTop +
                        metaRowH +
                        subjectBlockH +
                        locationBlockH +
                        pickupBlockH +
                        cardPadBottom;
                      const cardH = Math.min(maxSlotH, Math.max(naturalH, isUltraTight ? 32 : 42));
                      const cardX = colX + cardInsetX;
                      const cardY = currentCardY;
                      currentCardY += cardH + cardGapY;

                      const textLeftX = cardX + 3.5;
                      const metaBaselineY = cardY + cardPadTop + (isUltraTight ? 5.5 : 6.2);
                      let cursorY = cardY + cardPadTop + metaRowH + (isUltraTight ? 5.2 : 6.4);

                      return (
                        <g key={item.id}>
                          {/* Flat vector card surface */}
                          <rect
                            x={cardX}
                            y={cardY}
                            width={cardW}
                            height={cardH}
                            rx={palette.cardRadius}
                            fill={catPal.cardFill}
                            stroke={catPal.cardStroke}
                            strokeWidth={0.6}
                          />

                          {/* Row 1: Time on left + Category Code tag on right */}
                          <text
                            x={textLeftX}
                            y={metaBaselineY}
                            fill={catPal.metaFill}
                            fontFamily={palette.bodyFont}
                            fontSize={timeFontSize}
                            fontWeight={700}
                            dominantBaseline="alphabetic"
                          >
                            {timeText}
                          </text>

                          <rect
                            x={cardX + cardW - 3.2 - badgeW}
                            y={cardY + cardPadTop - 0.5}
                            width={badgeW}
                            height={badgeH}
                            rx={1.5}
                            fill={catPal.badgeFill}
                            stroke={catPal.badgeStroke}
                            strokeWidth={0.5}
                          />
                          <text
                            x={cardX + cardW - 3.2 - badgeW / 2}
                            y={cardY + cardPadTop + badgeH - 2.3}
                            fill={catPal.badgeText}
                            fontFamily={palette.bodyFont}
                            fontSize={badgeFontSize}
                            fontWeight={700}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {catCode}
                          </text>

                          {/* Row 2: Subject Name */}
                          {subjectLines.map((line, lineIdx) => {
                            const lineY = cursorY + lineIdx * lineGapSubject;
                            return (
                              <text
                                key={`sub-${lineIdx}`}
                                x={textLeftX}
                                y={lineY}
                                fill={catPal.titleFill}
                                fontFamily={palette.bodyFont}
                                fontSize={subjectFontSize}
                                fontWeight={700}
                                dominantBaseline="alphabetic"
                              >
                                {line}
                              </text>
                            );
                          })}

                          {/* Row 3: Location / Venue */}
                          {(() => {
                            let nextY = cursorY + (subjectLines.length - 1) * lineGapSubject;
                            return (
                              <>
                                {locationLines.length > 0 ? (
                                  <g>
                                    {locationLines.map((line, lineIdx) => {
                                      nextY += lineIdx === 0 ? lineGapDetail + 2 : lineGapDetail;
                                      if (nextY > cardY + cardH - 2) return null;
                                      return (
                                        <text
                                          key={`loc-${lineIdx}`}
                                          x={textLeftX}
                                          y={nextY}
                                          fill={catPal.metaFill}
                                          fontFamily={palette.bodyFont}
                                          fontSize={detailFontSize}
                                          fontWeight={400}
                                          dominantBaseline="alphabetic"
                                        >
                                          {line}
                                        </text>
                                      );
                                    })}
                                  </g>
                                ) : null}

                                {/* Row 4: Pickup / Drop-off Caretaker */}
                                {pickupLines.length > 0 ? (
                                  <g>
                                    {pickupLines.map((line, lineIdx) => {
                                      nextY += lineIdx === 0 ? lineGapDetail + 1.5 : lineGapDetail;
                                      if (nextY > cardY + cardH - 2) return null;
                                      return (
                                        <text
                                          key={`pick-${lineIdx}`}
                                          x={textLeftX}
                                          y={nextY}
                                          fill={catPal.titleFill}
                                          fontFamily={palette.bodyFont}
                                          fontSize={detailFontSize}
                                          fontWeight={600}
                                          dominantBaseline="alphabetic"
                                        >
                                          {line}
                                        </text>
                                      );
                                    })}
                                  </g>
                                ) : null}
                              </>
                            );
                          })()}
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* Band Bottom Hairline Rule */}
              <line
                x1={contentX}
                y1={bodyY + bodyH}
                x2={contentX + contentW}
                y2={bodyY + bodyH}
                stroke={palette.gridDivider}
                strokeWidth={0.65}
              />
            </g>
          );
        })}

        {/* Optional Bottom Auxiliary Modules: Packing Checklist & Caretaker Contacts */}
        {hasAnyBottom ? (
          <g>
            {/* Clean top separator rule above bottom section */}
            <line
              x1={contentX}
              y1={bottomModuleTopY}
              x2={contentX + contentW}
              y2={bottomModuleTopY}
              stroke={palette.frameStroke}
              strokeWidth={0.75}
            />

            {hasBothBottom ? (
              <>
                {/* Left Column: Weekly Packing & Reminders (56%) */}
                {(() => {
                  const leftW = contentW * 0.56;
                  const rightX = contentX + leftW + 14;
                  const rightW = contentW - leftW - 14;
                  const titleY = bottomModuleTopY + 14;

                  return (
                    <>
                      <text
                        x={contentX}
                        y={titleY}
                        fill={palette.sectionLabelFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8}
                        fontWeight={700}
                        dominantBaseline="alphabetic"
                      >
                        WEEKLY PACKING &amp; REMINDERS
                      </text>

                      {activeChecklist.length > 0 ? (
                        activeChecklist.slice(0, 5).map((item, idx) => {
                          const rowY = titleY + 14 + idx * 14.5;
                          const label = truncateToWidth(item, leftW - 16, 7.2, false);
                          return (
                            <g key={`chk-${idx}`}>
                              <rect
                                x={contentX}
                                y={rowY - 6.5}
                                width={6.8}
                                height={6.8}
                                rx={1.2}
                                fill="none"
                                stroke={palette.checkboxStroke}
                                strokeWidth={0.7}
                              />
                              <text
                                x={contentX + 11.5}
                                y={rowY}
                                fill={palette.headingFill}
                                fontFamily={palette.bodyFont}
                                fontSize={7.2}
                                fontWeight={400}
                                dominantBaseline="alphabetic"
                              >
                                {label}
                              </text>
                            </g>
                          );
                        })
                      ) : (
                        <text
                          x={contentX}
                          y={titleY + 16}
                          fill={palette.mutedTextFill}
                          fontFamily={palette.bodyFont}
                          fontSize={7.2}
                          dominantBaseline="alphabetic"
                        >
                          Add weekly gear, uniforms, or homework reminders in the panel.
                        </text>
                      )}

                      {/* Subtle vertical divider between Packing and Contacts */}
                      <line
                        x1={contentX + leftW + 5}
                        y1={bottomModuleTopY + 7}
                        x2={contentX + leftW + 5}
                        y2={bottomModuleTopY + bottomModuleHeight - 6}
                        stroke={palette.gridDivider}
                        strokeWidth={0.65}
                      />

                      {/* Right Column: Pickup & Emergency Contacts (42%) */}
                      <text
                        x={rightX}
                        y={titleY}
                        fill={palette.sectionLabelFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8}
                        fontWeight={700}
                        dominantBaseline="alphabetic"
                      >
                        PICKUP &amp; EMERGENCY CONTACTS
                      </text>

                      {activeContacts.length > 0 ? (
                        activeContacts.slice(0, 4).map((contact, idx) => {
                          const rowY = titleY + 15 + idx * 17.5;
                          const nameText = truncateToWidth(
                            contact.name || 'Caretaker',
                            rightW * 0.52,
                            7.4,
                            true
                          );
                          const phoneText = truncateToWidth(
                            contact.phone || '',
                            rightW * 0.46,
                            7.1,
                            false
                          );
                          return (
                            <g key={contact.id}>
                              <text
                                x={rightX}
                                y={rowY}
                                fill={palette.headingFill}
                                fontFamily={palette.bodyFont}
                                fontSize={7.4}
                                fontWeight={700}
                                dominantBaseline="alphabetic"
                              >
                                {nameText}
                              </text>
                              <text
                                x={rightX + rightW}
                                y={rowY}
                                fill={palette.subtitleFill}
                                fontFamily={palette.metaFont}
                                fontSize={7.1}
                                fontWeight={400}
                                textAnchor="end"
                                dominantBaseline="alphabetic"
                              >
                                {phoneText}
                              </text>
                              {idx < activeContacts.slice(0, 4).length - 1 ? (
                                <line
                                  x1={rightX}
                                  y1={rowY + 5}
                                  x2={rightX + rightW}
                                  y2={rowY + 5}
                                  stroke={palette.gridDivider}
                                  strokeWidth={0.45}
                                />
                              ) : null}
                            </g>
                          );
                        })
                      ) : (
                        <text
                          x={rightX}
                          y={titleY + 16}
                          fill={palette.mutedTextFill}
                          fontFamily={palette.bodyFont}
                          fontSize={7.2}
                          dominantBaseline="alphabetic"
                        >
                          Add parent, grandparent, or school office contacts.
                        </text>
                      )}
                    </>
                  );
                })()}
              </>
            ) : hasChecklistBlock ? (
              /* Full-width 2-column Packing & Reminders */
              (() => {
                const titleY = bottomModuleTopY + 14;
                const halfW = (contentW - 18) / 2;
                return (
                  <>
                    <text
                      x={contentX}
                      y={titleY}
                      fill={palette.sectionLabelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={8}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      WEEKLY PACKING &amp; REMINDERS
                    </text>
                    {activeChecklist.slice(0, 5).map((item, idx) => {
                      const colIdx = idx < 3 ? 0 : 1;
                      const rowIdx = idx < 3 ? idx : idx - 3;
                      const x = contentX + colIdx * (halfW + 18);
                      const rowY = titleY + 14 + rowIdx * 14.5;
                      const label = truncateToWidth(item, halfW - 14, 7.3, false);
                      return (
                        <g key={`chk-solo-${idx}`}>
                          <rect
                            x={x}
                            y={rowY - 6.5}
                            width={6.8}
                            height={6.8}
                            rx={1.2}
                            fill="none"
                            stroke={palette.checkboxStroke}
                            strokeWidth={0.7}
                          />
                          <text
                            x={x + 11.5}
                            y={rowY}
                            fill={palette.headingFill}
                            fontFamily={palette.bodyFont}
                            fontSize={7.3}
                            fontWeight={400}
                            dominantBaseline="alphabetic"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                  </>
                );
              })()
            ) : (
              /* Full-width 2-column Caretaker Contacts */
              (() => {
                const titleY = bottomModuleTopY + 14;
                const halfW = (contentW - 20) / 2;
                return (
                  <>
                    <text
                      x={contentX}
                      y={titleY}
                      fill={palette.sectionLabelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={8}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      PICKUP &amp; EMERGENCY CONTACTS
                    </text>
                    {activeContacts.slice(0, 4).map((contact, idx) => {
                      const colIdx = idx % 2;
                      const rowIdx = Math.floor(idx / 2);
                      const x = contentX + colIdx * (halfW + 20);
                      const rowY = titleY + 15 + rowIdx * 16.5;
                      const nameText = truncateToWidth(
                        contact.name || 'Caretaker',
                        halfW * 0.55,
                        7.5,
                        true
                      );
                      const phoneText = truncateToWidth(
                        contact.phone || '',
                        halfW * 0.43,
                        7.2,
                        false
                      );
                      return (
                        <g key={`ct-solo-${contact.id}`}>
                          <text
                            x={x}
                            y={rowY}
                            fill={palette.headingFill}
                            fontFamily={palette.bodyFont}
                            fontSize={7.5}
                            fontWeight={700}
                            dominantBaseline="alphabetic"
                          >
                            {nameText}
                          </text>
                          <text
                            x={x + halfW}
                            y={rowY}
                            fill={palette.subtitleFill}
                            fontFamily={palette.metaFont}
                            fontSize={7.2}
                            textAnchor="end"
                            dominantBaseline="alphabetic"
                          >
                            {phoneText}
                          </text>
                        </g>
                      );
                    })}
                  </>
                );
              })()
            )}
          </g>
        ) : null}

        {/* Footer Metadata & Conditional Free-Theme Watermark */}
        <text
          x={contentX}
          y={footerBaselineY}
          fill={palette.mutedTextFill}
          fontFamily={palette.metaFont}
          fontSize={7.2}
          dominantBaseline="alphabetic"
        >
          {`${paper.shortLabel} · ${includeWeekends ? 'Mon–Sun' : 'Mon–Fri'} Weekly Schedule`}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerBaselineY}
            fill="#999999"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={contentX + contentW}
          y={footerBaselineY}
          fill={palette.headingFill}
          fontFamily={palette.metaFont}
          fontSize={7.2}
          fontWeight={700}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          Page 1 of 1
        </text>
      </svg>
    </div>
  );
}
