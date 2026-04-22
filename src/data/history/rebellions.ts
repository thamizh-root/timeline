import type { TimelineData } from '../polity/constitution';

export const timelineData: TimelineData = {
  title: {
    text: {
      headline: "South Indian Rebellions Timeline",
      text: "<p>Key revolts and resistance movements in Tamil Nadu against British rule, essential for TNPSC Unit 4/8.</p>"
    }
  },
  events: [
    {
      start_date: { year: "1799", month: "10", day: "16" },
      text: {
        headline: "Execution of Kattabomman",
        text: "Veerapandiya Kattabomman was hanged at Kayathar after a heroic resistance against the British East India Company."
      }
    },
    {
      start_date: { year: "1801", month: "10", day: "24" },
      text: {
        headline: "Marudhu Brothers Hanged",
        text: "The Marudhu brothers (Periya Marudhu and Chinna Marudhu) were executed by the British at Tiruppathur Fort."
      }
    },
    {
      start_date: { year: "1806", month: "7", day: "10" },
      text: {
        headline: "Vellore Mutiny",
        text: "The first major revolt by Indian soldiers against the British, occurring 50 years before the 1857 Sepoy Mutiny."
      }
    }
  ]
};
