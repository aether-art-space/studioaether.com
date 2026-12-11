import { seasonalImages, serviceImages, specialImages } from "./content.mjs";

const glamourPortrait = specialImages.glamour.find(({ src }) => src.endsWith("/08-glamour-08.jpg"));

const genres = [
  ["/portrait-photography-budapest", serviceImages.portrait[9], "center 3%", "Portraits", "Portréfotózás", "Porträts"],
  ["/glamour-boudoir-photography-budapest", glamourPortrait, "center 24%", "Glamour, boudoir & fine art", "Glamour, boudoir és fine art", "Glamour, Boudoir & Fine Art"],
  ["/corporate-photography-budapest", serviceImages.corporate[1], "center 7%", "Business & branding", "Üzleti fotózás és énmárka", "Business & Branding"],
  ["/fitness", serviceImages.fitness[0], "center 35%", "Fitness & yoga", "Fitnesz és jóga", "Fitness & Yoga"],
  ["/model-polaroids-budapest", specialImages.models[0], "center 6%", "Model digitals & portfolios", "Modellpolaroidok és portfólió", "Model-Digitals & Portfolios"],
  ["/pet-photography-budapest", specialImages.pet[0], "center 64%", "Pet photography", "Kisállatfotózás", "Tierfotografie"],
  ["/christmas-photoshoot", seasonalImages.photoshoot[0], "center 35%", "Christmas photography", "Karácsonyi fotózás", "Weihnachtsfotografie"]
];

const labelIndex = { en: 3, hu: 4, de: 5 };

export function giftCardGenres(language) {
  return genres.map((entry) => ({ path: entry[0], image: entry[1], objectPosition: entry[2], label: entry[labelIndex[language]] }));
}
