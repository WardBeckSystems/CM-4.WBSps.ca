/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
// The tuner's reading of a pitch, without the drawing.
import { autoCorrelate } from '../../web/pitch';
import { tuning } from '../web/CM-4';

const rate = 48000; // 111 hertz: an A string a little sharp
const sound = Float32Array.from({ length: 4096 }, (_, sampleIndex) => 0.3 * Math.sin((2 * Math.PI * 111 * sampleIndex) / rate));
const reading = tuning(autoCorrelate(sound, rate)); // null when there is no pitch
console.log(reading?.note, reading?.cents, 'cents, string', reading?.string);
