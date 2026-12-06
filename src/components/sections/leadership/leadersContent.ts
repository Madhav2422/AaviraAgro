// The year the journey began. The Leadership page counts the years from here.
export const since = 2016;

// The line at the top right of each leader's cover. {year} becomes the year above.
export const coverLine = "Since {year}";

export type Leader = {
  name: string;
  role: string;
  bio: string;
  // A few words for what each one looks after, shown as small tags.
  focus: string[];
  // The leader stands in front of their first name on a deep green cover. The photo must be a
  // cut-out: the person on a see-through background (a PNG or WebP), from just above the head
  // down to the waist. Without a photo, the cover shows the leader's name in gold instead.
  photo?: { src: string; alt: string };
};

// Add, remove or reorder the leaders here. The home page shows the same people, in the
// same order.
export const leaders: Leader[] = [
  {
    name: "Priyanka Dongardive",
    role: "Director",
    bio: "Priyanka leads the day-to-day running of Avvira. She keeps quality, people and processes on track, so every order leaves exactly as promised.",
    focus: ["Operations", "Quality", "Team"],
    // Add her photo here when it is ready, like Rahul's below:
    // photo: { src: "/images/leadership/priyanka-dongardive.webp", alt: "Priyanka Dongardive, Director of Avvira Agro Industries" },
  },
  {
    name: "Rahul Dongardive",
    role: "Co-Founder",
    bio: "Rahul co-founded Avvira in 2016 with a clear aim: an agro business that growers and buyers can both rely on. He leads the company's growth and its trade partnerships.",
    focus: ["Growth", "Partnerships", "Trade"],
    photo: {
      src: "/images/leadership/rahul-dongardive.webp",
      alt: "Rahul Dongardive, Co-Founder of Avvira Agro Industries",
    },
  },
];
