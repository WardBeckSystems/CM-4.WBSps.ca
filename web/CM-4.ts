/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-4 GUITAR: the tuner (the nearest note and its cents), the history of the cents, and the shape of the chord.
 *
 * Why: one module, one repository (CM = Code Module, software only). Used by: SUB MODULE - Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repository is mounted as `SUB MODULE - CM-4.WBSps.ca/`.
 */
import type { AnalysisWindow } from '../../web/engine';
import { noteName } from '../../web/glide';
import { parseChord, voicings, windowStart, TUNING, STRING_NAMES, type Frets, type Voicing } from '../../web/chords.js';
import { zoom, LABEL, type Surface } from '../../web/kit';

/** The tuner's reading: the note, its cents, and the open string (−1 when it is not an open string). */
export interface Tune { note: string; cents: number; string: number }
/** Gives the nearest note and its cents, and the string when the note is an open string (E2 A2 D3 G3 B3 E4); null for no pitch. Why: the screen, the tuner and the history show it. */
export function tuning(hertz: number): Tune | null {
  if (!(hertz > 0)) return null;
  const exactNote = 69 + 12 * Math.log2(hertz / 440);
  const nearestNote = Math.round(exactNote);
  if (nearestNote < 28 || nearestNote > 100) return null;
  return { note: noteName(nearestNote), cents: Math.round((exactNote - nearestNote) * 100), string: TUNING.indexOf(nearestNote) };
}

/** The in-tune band, ±cents. Why: the cents show green inside it. */
const IN_TUNE = 5;
/** Draws the cents of each step (±50 across) with the in-tune band down the middle. Why: the history of CM-4. */
export function drawCents(surface: Surface, rows: AnalysisWindow[]): void {
  const { context, width, height } = surface;
  const horizontal = (cents: number) => width / 2 + (cents / zoom.cents) * (width / 2 - 4);
  context.fillStyle = surface.ok; context.globalAlpha = 0.18;
  context.fillRect(horizontal(-IN_TUNE), 0, horizontal(IN_TUNE) - horizontal(-IN_TUNE), height);
  context.globalAlpha = 1;
  context.fillStyle = surface.dim;
  const step = zoom.cents > 30 ? 25 : zoom.cents > 12 ? 10 : 5;
  context.font = LABEL; context.textAlign = 'center';
  for (let cents = -Math.floor(zoom.cents / step) * step; cents <= zoom.cents; cents += step) {
    if (cents && Math.abs(cents) < zoom.cents) {
      context.fillStyle = surface.dim; context.fillRect(horizontal(cents), 0, 1, height);
      context.fillStyle = surface.ink; context.fillText(cents > 0 ? `+${cents}` : `${cents}`, horizontal(cents), height - 3);
    }
  }
  rows.forEach((row, rowIndex) => {
    const top = rowIndex * zoom.row;
    if (top > height) return;
    const reading = tuning(row.pitchHertz);
    if (!reading) return;
    context.fillStyle = Math.abs(reading.cents) <= IN_TUNE ? surface.ok : surface.mark;
    context.globalAlpha = reading.string >= 0 || Math.abs(reading.cents) <= IN_TUNE ? 1 : 0.45;
    context.fillRect(horizontal(reading.cents) - 3, top, 6, Math.max(3, zoom.row));
    context.globalAlpha = 1;
  });
}

/** Draws the tuner: the six strings (the string that sounds is lit), a cents scale and its needle. Why: the tuner of CM-4. */
export function drawTuner(surface: Surface, reading: Tune | null): void {
  const { context, width, height } = surface;
  const stringWidth = width / 6;
  context.font = '700 11px Helvetica Neue, Helvetica, Arial, sans-serif'; context.textAlign = 'center';
  STRING_NAMES.forEach((stringName, stringIndex) => {
    const on = reading?.string === stringIndex;
    context.fillStyle = on ? (Math.abs(reading!.cents) <= IN_TUNE ? surface.ok : surface.red) : surface.dim;
    context.beginPath(); context.arc(stringIndex * stringWidth + stringWidth / 2, 9, 7, 0, Math.PI * 2); context.fill();
    context.fillStyle = on ? '#fff' : surface.ink;
    context.fillText(stringName, stringIndex * stringWidth + stringWidth / 2, 13);
  });
  const scaleTop = 24, horizontal = (cents: number) => width / 2 + (cents / 50) * (width / 2 - 6);
  context.fillStyle = surface.ink; context.font = LABEL;
  for (let cents = -50; cents <= 50; cents += 10) {
    const big = cents % 50 === 0 || cents === 0;
    context.fillRect(horizontal(cents), scaleTop, 1, big ? 8 : 5);
    // The end figures stay inside the window.
    if (big) { context.textAlign = cents < 0 ? 'left' : cents > 0 ? 'right' : 'center'; context.fillText(cents > 0 ? `+${cents}` : `${cents}`, horizontal(cents) + Math.sign(cents) * 4, height - 2); }
  }
  context.fillStyle = surface.ok; context.globalAlpha = 0.3;
  context.fillRect(horizontal(-IN_TUNE), scaleTop, horizontal(IN_TUNE) - horizontal(-IN_TUNE), height - scaleTop - 12);
  context.globalAlpha = 1;
  if (reading) {
    context.fillStyle = Math.abs(reading.cents) <= IN_TUNE ? surface.ok : surface.red;
    context.fillRect(horizontal(Math.max(-50, Math.min(50, reading.cents))) - 3, scaleTop, 6, height - scaleTop - 12);
  }
}

/** The easiest voicing of each chord name, kept. Why: voicings is costly, and a chord stays for many frames. */
const SHAPES = new Map<string, Voicing | undefined>();
/** Draws the chord now as a guitar chord box: its easiest shape (AUDIO.GuitarChordTab's voicings). Why: a guitarist can play along. */
export function drawShape(surface: Surface, chord: string | null): void {
  const { context, width, height } = surface;
  const parsed = chord ? parseChord(chord.replace(/♯/g, '#').replace(/♭/g, 'b')) : null;
  let voicing = chord ? SHAPES.get(chord) : undefined;
  if (parsed && chord && !SHAPES.has(chord)) { voicing = voicings(parsed, parsed.bassPc, { limit: 1 })[0]; SHAPES.set(chord, voicing); }
  context.font = '700 11px Helvetica Neue, Helvetica, Arial, sans-serif'; context.textAlign = 'center'; context.fillStyle = surface.ink;
  if (!parsed || !voicing) { context.globalAlpha = 0.4; context.fillText(chord ? `${chord}: no shape` : 'no chord', width / 2, height / 2); context.globalAlpha = 1; return; }
  const frets: Frets = voicing.frets;
  const first = windowStart(frets);
  const boxLeft = width * 0.2, boxWidth = width * 0.6, boxTop = 26, boxHeight = height - boxTop - 6, stringGap = boxWidth / 5, fretGap = boxHeight / 5;
  context.fillText(parsed.name, width / 2, 11);
  context.strokeStyle = surface.mark; context.lineWidth = 1;
  for (let stringIndex = 0; stringIndex < 6; stringIndex++) {
    context.beginPath(); context.moveTo(boxLeft + stringIndex * stringGap, boxTop); context.lineTo(boxLeft + stringIndex * stringGap, boxTop + boxHeight); context.stroke();
  }
  for (let fretLine = 0; fretLine <= 5; fretLine++) {
    context.lineWidth = fretLine === 0 && first === 1 ? 3 : 1;
    context.beginPath(); context.moveTo(boxLeft, boxTop + fretLine * fretGap); context.lineTo(boxLeft + boxWidth, boxTop + fretLine * fretGap); context.stroke();
  }
  if (first > 1) { context.textAlign = 'right'; context.font = LABEL; context.fillText(`${first}fr`, boxLeft - 4, boxTop + fretGap / 2 + 3); }
  context.textAlign = 'center'; context.font = LABEL;
  const low = frets.findIndex((fret) => fret !== null);
  frets.forEach((fret, stringIndex) => {
    const stringLeft = boxLeft + stringIndex * stringGap;
    if (fret === null) { context.fillStyle = surface.ink; context.fillText('×', stringLeft, boxTop - 3); return; }
    if (fret === 0) { context.strokeStyle = surface.ink; context.beginPath(); context.arc(stringLeft, boxTop - 6, 3, 0, Math.PI * 2); context.stroke(); return; }
    context.fillStyle = stringIndex === low ? surface.red : surface.mark;
    context.beginPath(); context.arc(stringLeft, boxTop + (fret - first + 0.5) * fretGap, Math.min(stringGap, fretGap) * 0.32, 0, Math.PI * 2); context.fill();
  });
}
