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
  images: FoodPhoto[];
  note?: string;
}

export interface FoodPhoto {
  src: `/images/food/${string}.webp`;
  alt: string;
}

function photo(slug: string, alt: string): FoodPhoto {
  return { src: `/images/food/${slug}.webp`, alt };
}

function dish(meals: Meal[], id: string, name: string, alt: string, diet: FoodItem["diet"] = "veg"): FoodItem {
  return { id, name, meals, diet, images: [photo(id, alt)] };
}

// TODO: confirm same menu for both PGs
export const foodItems: FoodItem[] = [
  dish(["breakfast"], "dosa", "Dosa with Chutney", "Folded dosa served with coconut chutney and sambar"),
  dish(["breakfast"], "poori", "Poori with Aloo Kurma", "Three puffed pooris served with potato curry"),
  dish(["breakfast"], "uttapam", "Uttapam with Chutney", "Onion uttapam with green chillies and two chutneys"),
  dish(["breakfast"], "lemon-rice", "Lemon Rice", "Lemon rice with peanuts, curry leaves and dried red chillies"),
  dish(["breakfast"], "idli", "Idli with Sambar and Chutney", "Four idlis with vegetable sambar and coconut chutney"),
  dish(["breakfast"], "upma", "Upma", "Upma with cashews, peas, carrots and curry leaves"),
  dish(["breakfast", "dinner"], "chapati", "Chapati", "Stack of chapatis with the top chapati folded over"),
  // TODO: confirm which vegetables are served. Do not list a fixed weekly schedule.
  {
    id: "vegetable-curry", name: "Vegetable Curry", meals: ["lunch"], diet: "veg",
    note: "A different vegetable curry through the week, such as brinjal or ladies finger.",
    images: [
      photo("vegetable-curry", "Mixed vegetable curry in a steel bowl"),
      photo("vegetable-curry-brinjal", "Brinjal curry in a steel bowl"),
      photo("vegetable-curry-okra", "Okra fry with onions in a steel bowl"),
    ],
  },
  {
    ...dish(["lunch"], "vegetable-pachadi", "Vegetable Pachadi", "Vegetable pachadi with mustard seeds and curry leaves in a small steel bowl"),
    note: "A different vegetable pachadi through the week.",
  },
  dish(["lunch"], "pappu", "Pappu (Dal)", "Yellow dal topped with dried red chillies and coriander"),
  dish(["dinner"], "roti", "Roti", "Two round rotis on a steel plate"),
  dish(["lunch", "dinner"], "rasam", "Rasam", "Tomato rasam with coriander and curry leaves"),
  dish(["lunch"], "steamed-rice", "Steamed Rice", "Steamed white rice on a steel plate"),
  dish(["dinner"], "sambar-rice", "Sambar Rice", "Sambar rice with carrots, drumstick pieces and ghee"),
  dish(["dinner"], "egg-rice", "Egg Rice", "Egg fried rice with scrambled egg on a steel plate", "non-veg"),
  dish(["dinner"], "egg-curry", "Egg Curry", "Halved boiled eggs in red curry with coriander", "non-veg"),
  {
    ...dish(["dinner", "special"], "chicken-curry", "Chicken Curry", "Chicken curry in a steel bowl alongside white rice", "non-veg"),
    note: "Served twice a week",
  },
  // TODO: confirm chicken or veg, and how often it is served. Do not show a frequency.
  dish(["special"], "dum-biryani", "Dum Biryani", "Biryani with chicken, fried onions and raita on a steel plate", "non-veg"),
];

export const creditsPage = {
  name: "Photo credits",
  href: "/credits/",
  intro: "Sources and licences for the food photos on the Sri Lakshmi PGs menu.",
  changes: "Cropped, resized and converted to WebP",
};

export const foodCopy = {
  title: "Meals at Sri Lakshmi",
  subline: "Home-style South and North Indian meals.",
  note: "Photos are illustrative.",
  ask: "Ask for today's menu",
  message: "Could you share today's menu?",
  veg: "Vegetarian",
  "non-veg": "Non-vegetarian",
  vegetables: "The vegetable curry changes through the week.",
  chicken: "Chicken is served twice a week.",
};

export const mealKeys = Object.keys(mealLabels) as Meal[];
export function dishesFor(meal: Meal, t: (text: string) => string = text => text) {
  return foodItems.filter(item => item.meals.includes(meal)).map(item => t(item.name)).join(", ");
}

export function menuAnswer(t: (text: string) => string) {
  return [...mealKeys.map(meal => `${t(mealLabels[meal])}: ${dishesFor(meal, t)}.`), t(foodCopy.chicken), t(foodCopy.vegetables)].join("\n");
}

export const foodAnswer = menuAnswer(text => text);
