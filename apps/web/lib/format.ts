import { toBnDigits } from "@dhara/core";
const MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
export const bnDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${toBnDigits(d)} ${MONTHS[m - 1]} ${toBnDigits(y)}`;
};
/** ইংরেজি আইনের নম্বরও বাংলা অঙ্কে (46a → ৪৬A) */
export const bnNum = (num: string) => toBnDigits(num);
