// Primitive aliases shared by every domain type.

/** UI language: French is the source language and the fallback. */
export type Lang = 'fr' | 'en' | 'ar';
/** Text direction of a language (Arabic is right-to-left). */
export type TextDir = 'ltr' | 'rtl';
/** Calendar day « YYYY-MM-DD » (Africa/Tunis). */
export type IsoDay = string;
/** ISO-8601 timestamp with an offset, e.g. « 2026-12-07T14:47:00+01:00 ». */
export type IsoDateTime = string;
/** An i18n key (the namespace may be given as « ns:key »); keys prefixed with « @ » are resolved by the screen helper L(t, value). */
export type I18nKey = string;
/** What a store setter accepts: the next value, or a function of the previous one. */
export type Updater<T> = T | ((prev: T) => T);
/** A measurement that may be missing: a missing value is null, never 0. */
export type Measure = number | null;

// React's SVG typings omit the global HTML `dir` attribute, which React DOM forwards to an inline <svg>
// (used to keep sparklines left-to-right in RTL layouts).
declare module 'react' {
  interface SVGAttributes<T> {
    dir?: 'ltr' | 'rtl' | 'auto';
  }
}
