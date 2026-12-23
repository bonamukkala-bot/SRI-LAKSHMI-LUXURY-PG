const pexels = { name: "Pexels License", url: "https://www.pexels.com/license/" };

type Credit = { title: string; author: string; source: string; license: typeof pexels };

export const foodImageCredits: Partial<Record<string, Credit>> = {
  "pappu": {
    title: "Delicious Indian Dal Tadka in Brass Bowl", author: "Nosh Caterers",
    source: "https://www.pexels.com/photo/delicious-indian-dal-tadka-in-brass-bowl-30203314/",
    license: pexels,
  },
};
