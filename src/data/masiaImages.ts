// Direct Vite asset imports for all 32 official masía photographs
import img01 from '../assets/images/vila_01.png';
import img02 from '../assets/images/vila_02.png';
import img03 from '../assets/images/vila_03.png';
import img04 from '../assets/images/vila_04.png';
import img05 from '../assets/images/vila_05.png';
import img06 from '../assets/images/vila_06.png';
import img07 from '../assets/images/vila_07.png';
import img08 from '../assets/images/vila_08.png';
import img09 from '../assets/images/vila_09.png';
import img10 from '../assets/images/vila_10.png';
import img11 from '../assets/images/vila_11.png';
import img12 from '../assets/images/vila_12.png';
import img13 from '../assets/images/vila_13.png';
import img14 from '../assets/images/vila_14.png';
import img15 from '../assets/images/vila_15.png';
import img16 from '../assets/images/vila_16.png';
import img17 from '../assets/images/vila_17.png';
import img18 from '../assets/images/vila_18.png';
import img19 from '../assets/images/vila_19.png';
import img20 from '../assets/images/vila_20.png';
import img21 from '../assets/images/vila_21.png';
import img22 from '../assets/images/vila_22.png';
import img23 from '../assets/images/vila_23.png';
import img24 from '../assets/images/vila_24.png';
import img25 from '../assets/images/vila_25.png';
import img26 from '../assets/images/vila_26.png';
import img27 from '../assets/images/vila_27.png';
import img28 from '../assets/images/vila_28.png';
import img29 from '../assets/images/vila_29.png';
import img30 from '../assets/images/vila_30.png';
import img31 from '../assets/images/vila_31.png';
import img32 from '../assets/images/vila_32.png';

export const VILA_IMAGES: Record<number, string> = {
  1: img01,
  2: img02,
  3: img03,
  4: img04,
  5: img05,
  6: img06,
  7: img07,
  8: img08,
  9: img09,
  10: img10,
  11: img11,
  12: img12,
  13: img13,
  14: img14,
  15: img15,
  16: img16,
  17: img17,
  18: img18,
  19: img19,
  20: img20,
  21: img21,
  22: img22,
  23: img23,
  24: img24,
  25: img25,
  26: img26,
  27: img27,
  28: img28,
  29: img29,
  30: img30,
  31: img31,
  32: img32,
};

export const getImageByNumber = (num: number): string => {
  return VILA_IMAGES[num] || img01;
};

export const getImageByName = (filename: string): string => {
  const match = filename.match(/vila_?(\d+)/i);
  if (match) {
    const n = parseInt(match[1], 10);
    if (VILA_IMAGES[n]) return VILA_IMAGES[n];
  }
  return `/images/${filename}`;
};
