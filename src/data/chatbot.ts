import { site } from "./site";

export const chat = {
  launch: "Ask us",
  close: "Close chat",
  restart: "Restart chat",
  greeting: "Hi! What would you like to know about our hostels?",
  typing: "Typing…",
  input: "Ask a question",
  send: "Send message",
  unsure: "I’m not sure about that. You can ask the owner on WhatsApp.",
  confirm: "The owner will confirm these details. Send your question on WhatsApp.",
  gate: "Gate timings",
  food: "Food",
  choose: "Which hostel would you like to know about?",
  directions: "Directions",
  whatsapp: "Chat on WhatsApp",
  rent: "Rent and Deposit",
  rules: "Rules",
  location: "Location",
  visit: "Book a Visit",
  men: site.properties[0].shortName,
  women: site.properties[1].shortName,
};

export const initialChips = [chat.rent, chat.food, chat.rules, chat.location, chat.visit, chat.men, chat.women];
