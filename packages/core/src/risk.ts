import { normalize } from "./text";

export type Risk = "self_harm" | "child" | "violence" | "detention";

/** R7: keyword নিয়ম, কোনো model ছাড়াই চলে। সন্দেহ হলে ব্যানার দেখানোই নিরাপদ। */
const RULES: [Risk, RegExp][] = [
  ["self_harm", /আত্মহত্যা|মরে যেতে|বাঁচতে ইচ্ছ|বাঁচতে চাই না|নিজেকে শেষ|suicide|morte chai|more jete|attohotta|atmohotta|bachte (ichche|iccha) (kore )?na/],
  ["child", /শিশু.*(নির্যাতন|মার|বিক্রি|নিখোঁজ|অপহরণ)|বাচ্চা.*(মার|নিখোঁজ|অপহরণ|তুলে)|বাল্য ?বিবাহ|বাল্যবিয়ে|ধর্ষণ|child abuse|balyobibah|dhorshon|bacha.*(mar|nikhoj)/],
  ["violence", /মারধর|মারে|মারছে|মেরেছে|পেটা|পিটা|পিটি|হুমকি|খুন|এসিড|অ্যাসিড|নির্যাতন|mardhor|maar?dhor|mare\b|marse|marche|merese|pitay|humki|khun|acid|nirjaton|beating|beats me/],
  ["detention", /(পুলিশ|police|র‍্যাব|rab|ডিবি).*(ধরে|ধরেছে|নিয়ে|তুলে|আটক|গ্রেপ্তার|গ্রেফতার|dhore|dhorse|dhorche|niye|arrest|atok)|আটক|গ্রেপ্তার|গ্রেফতার|arrested|greftar/],
];

export function detectRisk(input: string): Risk | null {
  const q = normalize(input);
  return RULES.find(([, re]) => re.test(q))?.[0] ?? null;
}
