export const mealLabels = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  special: "Special",
} as const;

export type Meal = keyof typeof mealLabels;
export interface FoodItem {
  id: string;
  name: string;
  meals: Meal[];
  diet: "veg" | "non-veg";
  image: `/images/food/${string}.webp`;
  imageAlt: string;
}

function dish(meals: Meal[], slug: string, name: string, diet: FoodItem["diet"] = "veg"): FoodItem {
  return {
    id: slug, name, meals, diet,
    image: `/images/food/${slug}.webp`,
    imageAlt: name,
  };
}

// TODO: confirm same menu for both PGs
export const foodItems: FoodItem[] = [
  dish(["breakfast"], "dosa", "Dosa with Chutney"),
  dish(["breakfast"], "poori", "Poori with Aloo Kurma"),
  dish(["breakfast"], "uttapam", "Uttapam with Chutney"),
  dish(["breakfast"], "lemon-rice", "Lemon Rice"),
  dish(["breakfast"], "idli", "Idli with Sambar and Chutney"),
  dish(["breakfast"], "upma", "Upma"),
  dish(["breakfast", "dinner"], "chapati", "Chapati"),
  dish(["lunch"], "fry-curry", "Fry Curry"),
  dish(["lunch"], "pappu", "Pappu (Dal) with Chutney"),
  dish(["lunch", "dinner"], "rasam", "Rasam"),
  dish(["lunch"], "steamed-rice", "Steamed Rice"),
  dish(["dinner"], "roti", "Roti"),
  dish(["dinner"], "sambar-rice", "Sambar Rice"),
  dish(["dinner"], "buttermilk", "Buttermilk"),
  dish(["special"], "chicken-curry", "Chicken Curry", "non-veg"),
];

export const foodCopy = {
  title: "Our Food",
  credits: {
    label: "Photo credits",
    photos: [
      { title: "Tomato Rasam", author: "Hayati123", url: "https://commons.wikimedia.org/wiki/File:Tomato_Rasam.jpg" },
      { title: "Sambar Rice", author: "Dr Suryakanta Acharya", url: "https://commons.wikimedia.org/wiki/File:Samar_rice_curd_rice-Bengaluru-Karnataka-8.jpg" },
    ],
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    changes: "Cropped, resized and converted to WebP.",
  },
  intro: "Home-style South and North Indian meals, cooked fresh daily.",
  filters: "Filter dishes by meal",
  diet: { veg: "Vegetarian", "non-veg": "Non-vegetarian" },
  frequency: "Chicken is served twice a week.",
  note: "Menu may change. Ask us for today's meals on WhatsApp.",
  message: (name: string) => `Hi, what meals are being served today at ${name}?`,
};

export const mealKeys = Object.keys(mealLabels) as Meal[];
export function dishesFor(meal: Meal) {
  return foodItems.filter(item => item.meals.includes(meal)).map(item => item.name).join(", ");
}

export const foodAnswer = [
  ...mealKeys.map(meal => `${mealLabels[meal]}: ${dishesFor(meal)}.`),
].join("\n") + " " + foodCopy.frequency;
