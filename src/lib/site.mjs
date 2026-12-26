import { creativePriceFrom } from "../data/creativePricing.mjs";
import { studioPriceLabels, studioPricing } from "../data/studioPricing.mjs";
import { navGroups, pageByPath, site } from "../data/routes.mjs";

export const siteUrl = () => (import.meta.env.PUBLIC_SITE_URL || site.domain).replace(/\/+$/, "");

const basePath = (import.meta.env.PUBLIC_BASE_PATH || "").replace(/^\/+|\/+$/g, "");
const basePrefix = basePath ? `/${basePath}` : "";

export const sitePath = (path) => {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path) || !path.startsWith("/")) return path;
  return `${basePrefix}${path}`;
};

const germanNavLabels = {
  "gift cards": "Geschenkgutscheine",
  "photo studio": "Fotostudio", "selfie studio": "Selfie-Studio", "lights & equipment": "Licht & Equipment", "cameras and lenses for rent": "Kameras & Objektive mieten", "furniture & props": "Möbel & Requisiten", "outfits & accessories": "Outfits & Accessoires", "🎄 christmas studio": "🎄 Weihnachtsstudio",
  photographers: "Fotograf:innen", models: "Models", "stylists & brand designers": "Stylist:innen & Brand-Designer:innen", "make-up artists and hair stylists": "Make-up-Artists & Haarstylist:innen",
  "photography packages": "Fotoshooting-Pakete", "wedding photography": "Hochzeitsfotografie", "commercial photography": "Werbefotografie", "corporate photography": "Businessfotografie", "portrait photography": "Porträtfotografie", "fitness and yoga photography": "Fitness- & Yogafotografie", "glamour / boudoir / art photography": "Glamour / Boudoir / Fine Art", "model polaroids / digitals": "Model-Polaroids / Digitals", "pet photography": "Tierfotografie", "ID photo": "Pass- & Ausweisfotos", "🎄 christmas photography": "🎄 Weihnachtsfotografie"
};

// Use conventional, readable German copy in the UI. The previous inclusive
// colon forms (e.g. "Fotograf:innen") rendered awkwardly in headings and
// navigation, so normalize them to the concise nouns used by the site.
export const naturalGerman = (value) => {
  if (typeof value === "string") {
    return value
      .replace(/Fotograf:innen/g, "Fotografen").replace(/Fotograf:in/g, "Fotograf")
      .replace(/Stylist:innen/g, "Stylisten").replace(/Stylist:in/g, "Stylist")
      .replace(/Künstler:innen/g, "Künstler").replace(/Künstler:in/g, "Künstler")
      .replace(/Mentor:innen/g, "Mentoren").replace(/Mentor:in/g, "Mentor")
      .replace(/Einsteiger:innen/g, "Einsteiger").replace(/Anfänger:innen/g, "Anfänger")
      .replace(/Kund:innen/g, "Kunden").replace(/Teilnehmer:innen/g, "Teilnehmer")
      .replace(/Athlet:innen/g, "Athleten").replace(/Wettkämpfer:innen/g, "Wettkämpfer")
      .replace(/Sportler:innen/g, "Sportler").replace(/Personal Trainer:innen/g, "Personal Trainer")
      .replace(/Partner:innen/g, "Partner").replace(/Unternehmer:innen/g, "Unternehmer")
      .replace(/Performer:innen/g, "Performer").replace(/Schauspieler:innen/g, "Schauspieler")
      .replace(/Influencer:in/g, "Influencer").replace(/Tourist:in/g, "Tourist")
      .replace(/Begleiter:innen/g, "Begleiter").replace(/Freund:innen/g, "Freunde")
      .replace(/Solo-Künstler:innen/g, "Solo-Künstler").replace(/Brand-Designer:innen/g, "Brand-Designer")
      .replace(/Haarstylist:innen/g, "Haarstylisten").replace(/ansässige:r/g, "ansässiger")
      .replace(/Teilnehmenden/g, "Teilnehmern").replace(/Gewinner:in/g, "Gewinner")
      .replace(/Finanzunternehmer:in/g, "Finanzunternehmer").replace(/Kosmetikunternehmer:in/g, "Kosmetikunternehmer")
      .replace(/Marketing-Spezialist:in/g, "Marketing-Spezialist").replace(/Besucher:in/g, "Besucher")
      .replace(/Jede:r/g, "Jeder").replace(/jede:r/g, "jeder").replace(/eine:n/g, "einen")
      .replace(/einer:n/g, "eines").replace(/unserer Künstler:innen/g, "unserer Künstler")
      .replace(/Fotograf:innenprofil/g, "Fotografenprofil")
      .replace(/([A-Za-zÄÖÜäöüß-]+):innen\b/g, "$1en")
      .replace(/([A-Za-zÄÖÜäöüß-]+):in\b/g, "$1");
  }
  if (Array.isArray(value)) return value.map(naturalGerman);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, naturalGerman(item)]));
  return value;
};

export const absoluteUrl = (path) => new URL(sitePath(path), `${siteUrl()}/`).toString();

const bookingFooterDecisions = {
  all: new Set([
    "/", "/hu", "/de",
    "/studio", "/hu/studio", "/de/studio",
    "/equipment", "/hu/equipment", "/de/equipment",
    "/props", "/hu/props", "/de/props",
    "/booking", "/hu/booking", "/de/booking",
    "/faq", "/hu/faq", "/de/faq",
    "/christmas-studio", "/hu/christmas-studio", "/de/christmas-studio"
  ]),
  selfieContact: new Set(["/selfie-studio-budapest", "/hu/selfie-studio-budapest"]),
  artists: new Set([
    "/photographers-budapest", "/hu/photographers-budapest",
    "/models-budapest", "/hu/models-budapest",
    "/stylists", "/hu/stylists",
    "/make-up-artists", "/hu/make-up-artists",
    "/packages", "/hu/packages",
    "/commercial-photography-budapest", "/hu/commercial-photography-budapest",
    "/corporate-photography-budapest", "/hu/corporate-photography-budapest",
    "/portrait-photography-budapest", "/hu/portrait-photography-budapest",
    "/fitness", "/hu/fitness",
    "/glamour-boudoir-photography-budapest", "/hu/glamour-boudoir-photography-budapest",
    "/model-polaroids-budapest", "/hu/model-polaroids-budapest",
    "/pet-photography-budapest", "/hu/pet-photography-budapest",
    "/photographer-daniel", "/hu/photographer-daniel",
    "/photographer-alexandra", "/hu/photographer-alexandra",
    "/christmas-photoshoot", "/hu/christmas-photoshoot"
  ]),
  mentoring: new Set([
    "/photographer-mentoring-budapest", "/hu/photographer-mentoring-budapest"
  ]),
  none: new Set([
    "/id-photo", "/hu/id-photo",
    "/privacy-policy", "/hu/privacy-policy",
    "/wedding-photography", "/hu/wedding-photography",
    "/post-booking", "/hu/post-booking", "/de/post-booking",
    "/selfie-booking", "/hu/selfie-booking", "/de/selfie-booking",
    "/selfie-post-booking", "/hu/selfie-post-booking", "/de/selfie-post-booking"
  ])
};

export const bookingFooterVariantFor = (page) => {
  const canonicalPath = page.path.replace(/^\/(hu|de)(?=\/|$)/, "") || "/";
  for (const [variant, paths] of Object.entries(bookingFooterDecisions)) {
    if (paths.has(page.path) || paths.has(canonicalPath)) return variant === "none" ? null : variant;
  }
  return null;
};

export const localizedPath = (path, language) => {
  const page = pageByPath.get(path);
  const localized = page?.alternatePaths?.[language] || path;
  return sitePath(localized);
};

export const localizedNav = (language) => navGroups.map((group) => ({
  ...group,
  label: language === "hu" ? group.huLabel : language === "de" ? naturalGerman(group.deLabel) : group.label,
  links: group.links.map(([path, label, huLabel, anchor]) => [
    `${localizedPath(path, language)}${anchor ? `#${anchor}` : ""}`,
    language === "hu" ? huLabel : language === "de" ? naturalGerman(germanNavLabels[label] || label) : label
  ])
}));

export const introFor = (page) => {
  if (page.language === "de") {
    if (page.section === "home") return naturalGerman("Ein kreatives Fotostudio in Budapest – für Profis und Einsteiger:innen.");
    if (page.section === "booking") return "Buche das Studio für ein Fotoshooting, einen Workshop oder eine private Selfie-Session.";
    if (page.section === "faq") return "Antworten zu Studio, Ausstattung, Buchung und Fotoshootings.";
    if (page.section === "legal") return "Datenschutzinformationen für aether art space.";
    return `Entdecke ${page.purpose.toLowerCase()} im aether art space in Budapest.`;
  }
  if (page.section === "home") {
    return page.language === "hu"
      ? "Profiknak és első alkalommal érkezőknek is kialakított alkotótér Budapesten."
      : "A creative studio in Budapest, made for professionals and first-time creatives alike.";
  }
  if (page.section === "booking") {
    return page.language === "hu"
      ? "Foglalj időpontot fotózáshoz, workshophoz vagy privát szelfi élményhez."
      : "Book the studio for a photoshoot, workshop or private selfie session.";
  }
  if (page.section === "faq") {
    return page.language === "hu"
      ? "Válaszok a stúdióról, felszerelésről, foglalásról és fotózásokról."
      : "Answers about the studio, equipment, bookings and photoshoots.";
  }
  if (page.section === "legal") {
    return page.language === "hu"
      ? "Az aether art space adatkezelési tájékoztatója."
      : "Privacy information for aether art space.";
  }
  return page.language === "hu"
    ? `Fedezd fel az ${page.purpose.toLowerCase()} lehetőségeit az aether art space budapesti stúdiójában.`
    : `Explore ${page.purpose.toLowerCase()} at aether art space in Budapest.`;
};

const faqParagraph = (text) => ({ type: "paragraph", text });
const faqList = (items) => ({ type: "list", items });

export const studioCare = {
  en: {
    question: "What happens if a backdrop gets dirty or damaged?",
    selfieUse: "Backdrops are free to use if they stay spotless.",
    damage: "If a backdrop gets dirty or damaged, we charge 10,000 HUF.",
    rentalBackdrop: "If you step on a paper backdrop, we charge 3,000 HUF per booking.",
    responsibility: "If you, your guests or your pets cause damage or leave a mess, you must cover the cost of any necessary cleaning or replacement."
  },
  hu: {
    question: "Mi történik, ha a háttér bepiszkolódik vagy megsérül?",
    selfieUse: "A hátterek használata ingyenes, ha makulátlanok maradnak.",
    damage: "Ha egy háttér bepiszkolódik vagy megsérül, 10 000 Ft díjat számítunk fel.",
    rentalBackdrop: "Ha rálépsz a papírháttérre, foglalásonként 3 000 Ft díjat számítunk fel.",
    responsibility: "Ha te, a vendégeid vagy a háziállataid kárt okoztok vagy szennyeződést hagytok magatok után, neked kell fedezned a szükséges tisztítás vagy csere költségét."
  },
  de: {
    question: "Was passiert, wenn ein Hintergrund schmutzig oder beschädigt wird?",
    selfieUse: "Die Hintergründe kannst du kostenlos nutzen, solange sie makellos bleiben.",
    damage: "Wird ein Hintergrund verschmutzt oder beschädigt, berechnen wir 10.000 HUF.",
    rentalBackdrop: "Wenn du einen Papierhintergrund betrittst, berechnen wir 3.000 HUF pro Buchung.",
    responsibility: "Wenn du, deine Gäste oder deine Haustiere Schäden oder Verschmutzungen verursachen, trägst du die Kosten für die notwendige Reinigung oder den Ersatz."
  },
  ko: {
    question: "셀프사진관 배경이 더러워지거나 손상되면 어떻게 되나요?",
    selfieUse: "셀프사진관 배경을 깨끗하게 유지하시면 무료로 이용하실 수 있습니다.",
    damage: "배경이 더러워지거나 손상되면 10,000 HUF가 부과됩니다.",
    rentalBackdrop: "종이 배경을 밟으면 예약당 3,000 HUF가 부과됩니다.",
    responsibility: "본인이나 동반자, 반려동물이 오염이나 손상을 일으킨 경우 필요한 청소 또는 교체 비용은 방문객이 부담하셔야 합니다."
  }
};

const selfieFaqItemsEn = [
  ["Are dogs allowed in the Selfie Studio?", "Yes, dogs are welcome for your selfie session. Please let us know in advance and keep the studio clean. " + studioCare.en.responsibility],
  ["Can I use a gift voucher or booking coupon?", "Yes. Book your session online and follow the instructions on your voucher. Depending on the voucher, enter its code in the booking notes or at payment, and bring the voucher number with you. You do not need to print it."],
  ["What is the cancellation or rescheduling policy?", "Cancel or reschedule more than 7 days before your session and there is no fee. Changes made within 7 days require 50% of the booking price; within 24 hours, the full booking price applies. The same terms apply when moving your session to another date."],
  ["Can I pay by cash or card at the studio?", "Yes. You can pay on site by either cash or card."],
  ["Can I arrive early to get ready?", "Please arrive for your booked start time. The dressing and make-up area is available during your session, and getting ready counts toward the booked time. We cannot offer early access when the studio is reserved for another booking."],
  ["Can I recreate a reference photo or use more than one background?", "You can take inspiration from a reference, although the self-service setup has some limits. Background changes are possible with staff assistance and take extra time; a 30-minute session normally uses one background, so book enough time for the looks you want."],
  [studioCare.en.question, studioCare.en.selfieUse + " " + studioCare.en.damage],
];

const selfieFaqItemsHu = [
  ["Hozhatok kutyát a szelfi stúdióba?", "Igen, kutyát is hozhatsz a szelfifotózásra. Kérjük, előre jelezd, és ügyelj arra, hogy tisztán hagyjátok a stúdiót. " + studioCare.hu.responsibility],
  ["Felhasználhatok ajándékutalványt vagy foglalási kupont?", "Igen. Foglalj online, és kövesd az utalványon szereplő útmutatót. Az utalvány típusától függően a kódot a foglalás megjegyzésébe vagy a fizetésnél add meg, és hozd magaddal az utalvány számát. Kinyomtatni nem szükséges."],
  ["Mi a lemondási és időpont-módosítási feltétel?", "A fotózás előtt több mint 7 nappal díjmentesen mondhatod le vagy módosíthatod az időpontot. 7 napon belüli módosításnál a foglalási ár 50%-a, 24 órán belül pedig a teljes ár fizetendő. Az időpont másik napra helyezésére is ugyanezek a feltételek vonatkoznak."],
  ["Fizethetek készpénzzel vagy bankkártyával a stúdióban?", "Igen. A helyszínen készpénzzel és bankkártyával is fizethetsz."],
  ["Érkezhetek korábban készülődni?", "Kérjük, a lefoglalt kezdési időpontra érkezz. Az öltöző és a sminkasztal a foglalás ideje alatt használható, a készülődés is beleszámít a lefoglalt időbe. Korábbi belépést nem tudunk biztosítani, ha a stúdiót egy másik foglalás használja."],
  ["Elkészíthetünk egy referenciaképet, vagy használhatunk több hátteret?", "A referenciaképből inspirálódhattok, de az önkiszolgáló rendszernek vannak korlátai. A hátterek cseréjében munkatársunk tud segíteni, ami extra időt igényel; egy 30 perces alkalom során általában egy hátteret használunk, ezért foglalj elegendő időt a tervezett képekhez."],
  [studioCare.hu.question, studioCare.hu.selfieUse + " " + studioCare.hu.damage],
];

const selfieFaqItemsDe = [
  ["Darf ich einen Hund ins Selfie-Studio mitbringen?", "Ja, Hunde sind bei deiner Selfie-Session willkommen. Bitte gib uns vorher Bescheid und hinterlasse das Studio sauber. " + studioCare.de.responsibility],
  ["Kann ich einen Gutschein oder Buchungscode einlösen?", "Ja. Buche deine Session online und folge den Hinweisen auf deinem Gutschein. Je nach Gutschein gibst du den Code in den Buchungsnotizen oder bei der Zahlung ein und bringst die Gutscheinnummer mit. Ein Ausdruck ist nicht nötig."],
  ["Wie lauten die Stornierungs- und Umbuchungsbedingungen?", "Mehr als 7 Tage vor der Session kannst du kostenlos stornieren oder umbuchen. Bei Änderungen innerhalb von 7 Tagen werden 50 % des Buchungspreises fällig; innerhalb von 24 Stunden der volle Preis. Dieselben Bedingungen gelten bei einer Verlegung auf einen anderen Termin."],
  ["Kann ich im Studio bar oder mit Karte bezahlen?", "Ja. Du kannst vor Ort bar oder mit Karte bezahlen."],
  ["Kann ich früher kommen, um mich fertig zu machen?", "Bitte komme zu deiner gebuchten Startzeit. Umkleide und Make-up-Platz kannst du während deiner Session nutzen; die Vorbereitung zählt zur gebuchten Zeit. Ein früherer Zugang ist nicht möglich, wenn das Studio für eine andere Buchung reserviert ist."],
  ["Kann ich ein Referenzfoto nachstellen oder mehrere Hintergründe nutzen?", "Du kannst dich von einem Referenzfoto inspirieren lassen, aber das Self-Service-System hat gewisse Grenzen. Ein Hintergrundwechsel ist mit Unterstützung unseres Teams möglich und braucht zusätzliche Zeit. Bei einer 30-minütigen Session wird normalerweise ein Hintergrund genutzt – plane daher genug Zeit für deine Ideen ein."],
  [studioCare.de.question, studioCare.de.selfieUse + " " + studioCare.de.damage],
];

const selfieFaqItemsKo = [
  ["셀프사진관에 반려견을 데려갈 수 있나요?", "네, 셀프 촬영에 반려견을 데려오실 수 있습니다. 미리 알려주시고 스튜디오를 깨끗하게 사용해 주세요. " + studioCare.ko.responsibility],
  ["기프트 바우처나 예약 쿠폰을 사용할 수 있나요?", "네. 온라인으로 예약하고 바우처 안내를 따라 주세요. 바우처 종류에 따라 예약 메모 또는 결제 단계에서 코드를 입력하고, 바우처 번호를 가져와 주세요. 출력하실 필요는 없습니다."],
  ["예약 취소 또는 변경 규정은 어떻게 되나요?", "촬영일 7일보다 더 일찍 취소하거나 변경하면 수수료가 없습니다. 촬영 7일 이내 변경은 예약 금액의 50%, 24시간 이내 변경은 전체 금액이 적용됩니다. 날짜 변경에도 같은 조건이 적용됩니다."],
  ["현장에서 현금이나 카드로 결제할 수 있나요?", "네. 스튜디오에서 현금 또는 카드로 결제하실 수 있습니다."],
  ["촬영 준비를 위해 일찍 도착해도 되나요?", "예약 시작 시간에 맞춰 도착해 주세요. 탈의실과 메이크업 테이블은 예약 시간 동안 이용할 수 있으며, 준비 시간도 예약 시간에 포함됩니다. 다른 예약이 있으면 일찍 입장하실 수 없습니다."],
  ["레퍼런스 사진처럼 촬영하거나 배경을 여러 개 사용할 수 있나요?", "레퍼런스에서 아이디어를 얻어 촬영할 수 있지만 셀프 촬영 시스템에는 일부 한계가 있습니다. 배경 교체는 직원의 도움이 필요하고 추가 시간이 걸립니다. 30분 촬영은 보통 한 가지 배경을 사용하므로 원하는 촬영에 맞춰 충분한 시간을 예약해 주세요."],
  [studioCare.ko.question, studioCare.ko.selfieUse + " " + studioCare.ko.damage],
];

export const selfieFaqItemsFor = (page) => page.language === "hu" ? selfieFaqItemsHu : page.language === "de" ? selfieFaqItemsDe : page.language === "ko" ? selfieFaqItemsKo : selfieFaqItemsEn;

const faqItemsEn = [
  ["What is aether art space?", [faqParagraph("Aether Art Space is a professional yet welcoming photo studio in the heart of Budapest, offering studio rental, equipment, props, wardrobe and creative services for photographers and other creatives.")]],
  ["Is the studio suitable for beginners?", [faqParagraph("The studio is perfect for first timers and beginners. We help you set the lights and your camera for free at the beginning of your shoot if you wish. You can also ask for full assistance for 4,000 HUF/hour.")]],
  ["What are the studio opening hours?", [faqList(["The studio is open by appointment only.", "Monday–Sunday: 09:00–22:00"])]],
  ["What is the studio layout and size?", [faqList(["The studio has two rooms.", "The ceiling is 4.2 m high.", "There is 10 m of shooting distance from the backdrop and a 60 m² shooting area.", "A separate dressing room with a make-up desk is available."])]],
  ["Are you pet-friendly and can I bring animals?", [faqList(["Yes. The studio is pet-friendly, and animals can be brought for shoots by arrangement."]), faqParagraph(studioCare.en.responsibility)]],
  ["What equipment and resources are available on site?", [faqList(["Lighting: powerful flash strobes, LED lights and a broad range of light modifiers, including softboxes, umbrellas, beauty dishes, snoots and reflectors.", "Cameras and lenses: analog and digital cameras, including 35mm, medium-format and instant cameras, with lenses that can be used with a rented or your own camera.", "Other equipment: fog machines, tripods and more.", "Props and wardrobe: vintage furniture, outfits, accessories and other creative items, many available to use in the studio."])]],
  ["Can I use my camera with the strobes?", [faqList(["We have on-camera flash triggers compatible with any brand, plus some sync cables for old-school camera types.", "If your camera does not have a hot-shoe, we can use the LED lights instead."])]],
  ["Do you have continuous lighting for video shoots?", [faqList(["Yes, we have LED lighting suitable for both photography and video."])]],
  ["Is it free to use the props and the clothes?", [faqList([{ text: "All props are free to use in the studio - go crazy. Almost all clothes are also free to use in the studio with the exception of few", children: ["antique folk dresses", "bridal dress"] }])]],
  ["Is it hygienic to wear the clothes in the studio?", [faqParagraph("We take care to keep the wardrobe clean between uses. For hygiene, please wear the clothing with underwear; underwear is not provided.")]],
  ["What backdrops and seasonal sets are available?", [faqParagraph("We offer 2.7 m wide paper backdrops, textile backdrops and custom-built backdrops. Seasonal sets, including Christmas decoration, are also available when offered.")]],
  ["What are the pricing and booking options?", [faqList([
    `Discounted studio rate: ${studioPriceLabels("en").discounted}, Monday–Thursday 09:00–18:00.`,
    `Standard studio rate: ${studioPriceLabels("en").standard}, Monday–Thursday 18:00–22:00 and Friday–Sunday 09:00–22:00.`,
    `10-hour pass: ${studioPriceLabels("en").pass}, usable flexibly by the hour between 10:00 and 22:00. Save up to ${studioPricing.savingsPercent}% compared with the standard hourly rate.`,
    "Outside regular opening hours: HUF 10,000/hour by email.",
    "Filmings and castings with 5 or more participants: HUF 10,000/hour.",
    "For make-up, studio rental is half price; it is free during make-up time when working with the studio's make-up artists.",
    { text: "Extras:", children: ["Paper backdrop: HUF 3,000 per booking if stepped on", `Make-up: ${creativePriceFrom("makeup", "en")} per booking`, "Large Angel Wings: HUF 8,000 per booking", "Assistance in Hungarian or English: HUF 4,000/hour", `Styling: ${creativePriceFrom("styling", "en")} per booking`, "Unique Outfits: from HUF 5,000 per booking", "Camera rental: HUF 4,000–9,000/hour", "Photo Models: from HUF 15,000/hour", "Fog Machine: HUF 5,000 per booking", "Aquarium: HUF 39,000 per booking"] }
  ])]],
  ["How can I book the studio?", [faqParagraph("Book through our online booking system or contact us by email."), faqList([{ text: "Open the booking system", href: "/booking" }, { text: "Email photostudio.aether@gmail.com", href: "mailto:photostudio.aether@gmail.com" }])]],
  ["Can I extend my booking while in the studio?", [faqParagraph("If the studio is available after your booking, you can extend your session by the hour at the applicable hourly rate. Setup and tear-down are part of the booked time, so please include them when calculating your reservation.")]],
  ["What is your cancellation policy?", [faqParagraph("Cancellation or rescheduling more than 24 hours but within 7 days before the booking requires payment of 50% of the booking price. Cancellation or rescheduling within 24 hours before the booking requires payment of the full booking price. The same time windows apply when moving a booking to another date.")]],
  ["Who are the resident artists you work with?", [faqParagraph("Resident photographers offer packages: Small (39,000 HUF), Standard (59,000 HUF) and All-inclusive (79,000 HUF). Models can be booked together with the studio. Resident make-up artists, hair stylists and fashion stylists are also available for booking.")]],
  ["Do you have a private changing area?", [faqList(["Yes, we have a whole room dedicated to make-up, preparation and changing in private."])]],
  ["Can I do my make-up and hair in the studio?", [faqList(["Yes, we have a dedicated make-up desk with hair products, hairdryer, hair iron and so on."])]],
  ["Can I take a shower after my shoot?", [faqList(["Yes, we have a shower with shower gel and shampoo if you need it."])]],
  ["Can I iron my clothes in the studio?", [faqList(["Yes, we have an iron, ironing board and a clothes steamer in the studio for you to use."])]],
  ["Are there drinks, coffee, tea in the studio?", [faqParagraph("Coffee, tea and mineral water are all available for free.")]]
];

const faqItemsHu = [
  ["Mi az Aether Art Space stúdió?", [faqParagraph("Az Aether Art Space egy professzionális, ugyanakkor barátságos fotóstúdió Budapest szívében, amely stúdióbérlést, felszerelést, kellékeket, ruhatárat és kreatív szolgáltatásokat kínál fotósoknak és más alkotóknak.")]],
  ["Alkalmas a stúdió kezdőknek is?", [faqParagraph("Igen. A stúdió tökéletes első alkalommal érkezők és kezdők számára. A fotózás elején, ha szeretnéd, ingyen segítünk beállítani a világítást és a fényképezőgépedet. Teljes körű asszisztenciát is kérhetsz 4 000 Ft/óra díjért.")]],
  ["Mikor használható a stúdió?", [faqList(["A stúdió kizárólag előzetes időpontfoglalással használható.", "Hétfő–vasárnap: 09:00–22:00"])]],
  ["Mekkora és hogyan épül fel a stúdió?", [faqList(["A stúdió két helyiségből áll.", "A belmagasság 4,2 méter.", "A háttértől 10 méteres fotózási távolság és 60 m²-es fotózási terület áll rendelkezésre.", "Külön öltözőszoba sminkasztallal is rendelkezésre áll."])]],
  ["Állatbarát a stúdió? Hozhatok állatot?", [faqParagraph("Igen. A stúdió állatbarát, és előzetes egyeztetéssel állatot is hozhatsz fotózáshoz."), faqParagraph(studioCare.hu.responsibility)]],
  ["Milyen felszerelés és eszközök érhetők el a helyszínen?", [faqParagraph("Világításként erős vakurendszereket, LED-lámpákat és számos fénymódosítót használhatsz, például softboxokat, ernyőket, beauty dish-eket, snootokat és reflektorokat. Analóg és digitális, többek között 35 mm-es, középformátumú és instant fényképezőgépek, valamint bérelt vagy saját fényképezőgéppel használható objektívek érhetők el. Egyéb felszerelésként füstgépek, állványok és további eszközök állnak rendelkezésre. A vintage bútorok, ruhák, kiegészítők és más kreatív tárgyak közül sok használható a stúdióban.")]],
  ["Használhatom a saját fényképezőgépemet a vakukkal?", [faqParagraph("Igen. Bármely márkával kompatibilis, fényképezőgépre szerelhető vaku-kioldóink, valamint néhány régebbi típushoz szinkronkábeleink is vannak. Ha a fényképezőgépen nincs vakupapucs, LED-világítást tudunk használni.")]],
  ["Van folyamatos fény videózáshoz?", [faqList(["Igen, a LED világításunk fotózáshoz és videózáshoz is alkalmas."])]],
  ["Ingyenes a kellékek és ruhák használata?", [faqList([{ text: "Igen. A stúdióban minden kellék ingyenesen használható. A ruhák nagy része is ingyenes, kivéve:", children: ["antik népviseletek", "menyasszonyi ruha"] }])]],
  ["Higiénikus a ruhák használata?", [faqParagraph("A ruhatár tisztaságára két használat között figyelünk. Higiéniai okokból kérjük, a ruhákat fehérneművel viseld; fehérneműt nem biztosítunk.")]],
  ["Milyen hátterek és szezonális díszletek érhetők el?", [faqParagraph("2,7 méter széles papírháttereket, textil- és egyedi építésű háttereket kínálunk. Szezonális díszletek, többek között karácsonyi dekoráció is elérhető, amikor meghirdetjük.")]],
  ["Mik a bérlési és foglalási lehetőségek?", [faqList([
    `Kedvezményes stúdióár: ${studioPriceLabels("hu").discounted}, hétfő–csütörtök 09:00–18:00 között.`,
    `Normál stúdióár: ${studioPriceLabels("hu").standard}, hétfő–csütörtök 18:00–22:00, péntek–vasárnap 09:00–22:00 között.`,
    `10 órás bérlet: ${studioPriceLabels("hu").pass}, amely óránként rugalmasan használható 10:00 és 22:00 között. A normál óradíjhoz képest akár ${studioPricing.savingsPercent}% kedvezményt jelent.`,
    "Nyitvatartási időn kívül: 10 000 Ft/óra, e-mailes egyeztetéssel.",
    "5 vagy több résztvevős forgatás és casting: 10 000 Ft/óra.",
    "Sminkeléshez a stúdióbérlés féláron vehető igénybe; a sminkelés ideje alatt ingyenes, ha a stúdió sminkeseivel dolgozol.",
    { text: "Extrák:", children: ["Papírháttér: 3 000 Ft/foglalás, ha rálépnek", `Smink: ${creativePriceFrom("makeup", "hu")}/foglalás`, "Nagy angyalszárnyak: 8 000 Ft/foglalás", "Asszisztencia magyar vagy angol nyelven: 4 000 Ft/óra", `Styling: ${creativePriceFrom("styling", "hu")}/foglalás`, "Egyedi ruhák: 5 000 Ft-tól/foglalás", "Fényképezőgép-bérlés: 4 000–9 000 Ft/óra", "Fotómodellek: 15 000 Ft/órától", "Füstgép: 5 000 Ft/foglalás", "Akvárium: 39 000 Ft/foglalás"] }
  ])]],
  ["Hogyan tudok időpontot foglalni?", [faqParagraph("Az online foglalási rendszeren keresztül foglalhatsz, vagy e-mailben veheted fel velünk a kapcsolatot."), faqList([{ text: "Online foglalási rendszer megnyitása", href: "/hu/booking" }, { text: "E-mail: photostudio.aether@gmail.com", href: "mailto:photostudio.aether@gmail.com" }])]],
  ["Meghosszabbíthatom a foglalásomat a helyszínen?", [faqParagraph("Ha a foglalásod után a stúdió szabad, a fotózást óránként, az aktuális óradíj szerint meghosszabbíthatod. A berendezés és az elpakolás a lefoglalt idő részét képezi, ezért ezeket is számítsd bele a foglalás időtartamába.")]],
  ["Mi a lemondási szabályzatotok?", [faqParagraph("A foglalás előtti 24 órán túl, de 7 napon belül történő lemondás vagy időpont-áthelyezés esetén a foglalási ár 50%-át kell kifizetni. A foglalás előtti 24 órán belüli lemondás vagy időpont-áthelyezés esetén a teljes foglalási árat kell kifizetni. Ugyanezek a határidők vonatkoznak arra is, ha a foglalást másik időpontra szeretnéd áttenni.")]],
  ["Kikkel dolgoztok együtt?", [faqParagraph("A rezidens fotósok csomagjai: Small – 39 000 Ft, Standard – 59 000 Ft és All-inclusive – 79 000 Ft. A modellek a stúdióval együtt foglalhatók. Rezidens sminkesek, fodrászok és fashion stylistok is foglalhatók.")]],
  ["Van külön öltöző?", [faqList(["Igen, egy egész szoba áll rendelkezésre sminkeléshez, előkészületekhez és privát átöltözéshez."])]],
  ["Elkészíthetem a sminkemet és a hajamat a stúdióban?", [faqList(["Igen, külön sminkasztalunk van hajápolási termékekkel, hajszárítóval, hajvasalóval és egyéb eszközökkel."])]],
  ["Le tudok zuhanyozni a fotózás után?", [faqList(["Igen, zuhanyzó áll rendelkezésre, tusfürdővel és samponnal."])]],
  ["Kivasalhatom a ruháimat a stúdióban?", [faqList(["Igen, vasalót, vasalódeszkát és ruhagőzölőt biztosítunk."])]],
  ["Van ital, kávé, tea a stúdióban?", [faqParagraph("A kávé, tea és ásványvíz mind ingyenesen elérhető.")]]
];

const faqItemsDe = [
  ["Was ist aether art space?", [faqParagraph("Aether Art Space ist ein professionelles und zugleich entspanntes Fotostudio im Herzen von Budapest – mit Studiomiete, Equipment, Requisiten, Garderobe und kreativen Services.")]],
  ["Ist das Studio für Anfänger:innen geeignet?", [faqParagraph("Ja. Auf Wunsch helfen wir dir zu Beginn kostenlos beim Einrichten von Licht und Kamera. Eine umfassende Assistenz kannst du für 4.000 HUF pro Stunde buchen.")]],
  ["Wann ist das Studio geöffnet?", [faqList(["Nur nach Terminvereinbarung.", "Montag–Sonntag: 09:00–22:00"])]],
  ["Wie groß ist das Studio?", [faqList(["Zwei Räume.", "4,2 m Deckenhöhe.", "10 m Aufnahmeabstand zum Hintergrund und 60 m² Aufnahmefläche.", "Separater Umkleideraum mit Make-up-Platz."])]],
  ["Sind Tiere erlaubt?", [faqParagraph("Ja. Das Studio ist tierfreundlich; Tiere können nach Absprache zum Shooting mitgebracht werden."), faqParagraph(studioCare.de.responsibility)]],
  ["Welches Equipment gibt es?", [faqList(["Licht: leistungsstarke Studioblitze, LED-Dauerlicht und zahlreiche Lichtformer wie Softboxen, Schirme, Beauty-Dishes, Snoots und Reflektoren.", "Kameras und Objektive: analoge und digitale Kameras, darunter 35-mm-, Mittelformat- und Sofortbildkameras; die Objektive können mit einer gemieteten oder deiner eigenen Kamera verwendet werden.", "Weiteres Equipment: Nebelmaschine, Stative und mehr.", "Requisiten und Garderobe: Vintage-Möbel, Outfits, Accessoires und weitere kreative Gegenstände, von denen viele im Studio genutzt werden können."])]] ,
  ["Kann ich meine Kamera mit den Blitzen verwenden?", [faqParagraph("Ja. Wir haben markenkompatible Funkauslöser und einige Synchronkabel. Ohne Blitzschuh nutzen wir LED-Licht.")]],
  ["Gibt es Dauerlicht für Video?", [faqList(["Ja, unser LED-Licht eignet sich für Foto und Video."])]],
  ["Sind Requisiten und Kleidung kostenlos?", [faqList([{ text: "Alle Requisiten und fast alle Kleidungsstücke sind im Studio kostenlos nutzbar. Ausgenommen sind:", children: ["antike Trachten", "Brautkleider"] }])]],
  ["Ist die Garderobe hygienisch?", [faqParagraph("Wir halten die Garderobe zwischen den Einsätzen sauber. Bitte trage Kleidung aus hygienischen Gründen über Unterwäsche; Unterwäsche stellen wir nicht bereit.")]],
  ["Welche Hintergründe gibt es?", [faqParagraph("Wir bieten 2,7 m breite Papierhintergründe, Textilhintergründe und fest gebaute Sets. Saisonale Sets wie Weihnachtsdekoration sind verfügbar, wenn sie angeboten werden.")]],
  ["Welche Preise und Buchungsoptionen gibt es?", [faqList([
    `Vergünstigter Studio-Tarif: ${studioPriceLabels("de").discounted}, Montag–Donnerstag 09:00–18:00.`,
    `Standardtarif: ${studioPriceLabels("de").standard}, Montag–Donnerstag 18:00–22:00 und Freitag–Sonntag 09:00–22:00.`,
    `10-Stunden-Karte: ${studioPriceLabels("de").pass}, flexibel stundenweise zwischen 10:00 und 22:00 nutzbar. Gegenüber dem Standardtarif sparst du bis zu ${studioPricing.savingsPercent} %.`,
    "Außerhalb der regulären Öffnungszeiten: 10.000 HUF/Stunde nach Absprache per E-Mail.",
    "Filmproduktionen und Castings mit 5 oder mehr Teilnehmenden: 10.000 HUF/Stunde.",
    "Für Make-up ist die Studiomiete halb so teuer; während der Make-up-Zeit ist sie kostenlos, wenn du mit unseren Make-up-Artists arbeitest.",
    { text: "Extras:", children: ["Papierhintergrund: 3.000 HUF pro Buchung, wenn er betreten wird", `Make-up: ${creativePriceFrom("makeup", "de")} pro Buchung`, "Große Engelsflügel: 8.000 HUF pro Buchung", "Assistenz auf Ungarisch oder Englisch: 4.000 HUF/Stunde", `Styling: ${creativePriceFrom("styling", "de")} pro Buchung`, "Individuelle Outfits: ab 5.000 HUF pro Buchung", "Kameramiete: 4.000–9.000 HUF/Stunde", "Fotomodelle: ab 15.000 HUF/Stunde", "Nebelmaschine: 5.000 HUF pro Buchung", "Aquarium: 39.000 HUF pro Buchung"] }
  ])]],
  ["Wie buche ich das Studio?", [faqList([{ text: "Buchungssystem öffnen", href: "/de/booking" }, { text: "E-Mail: photostudio.aether@gmail.com", href: "mailto:photostudio.aether@gmail.com" }])]],
  ["Kann ich meine Buchung verlängern?", [faqParagraph("Wenn das Studio danach frei ist, kannst du stundenweise verlängern. Aufbau und Abbau gehören zur gebuchten Zeit.")]],
  ["Wie lautet die Stornierungsregelung?", [faqParagraph("Bei Stornierung oder Umbuchung mehr als 24 Stunden, aber innerhalb von 7 Tagen vor dem Termin, sind 50 % des Buchungspreises fällig. Innerhalb von 24 Stunden ist der volle Preis fällig.")]],
  ["Mit welchen Künstler:innen arbeitet ihr?", [faqParagraph("Unsere residenten Fotograf:innen bieten Pakete an: Small (39.000 HUF), Standard (59.000 HUF) und All-inclusive (79.000 HUF). Models können gemeinsam mit dem Studio gebucht werden. Auch residente Make-up-Artists, Haarstylist:innen und Fashion-Stylist:innen stehen zur Buchung bereit.")]],
  ["Gibt es einen privaten Umkleidebereich?", [faqList(["Ja, ein eigener Raum steht für Make-up, Vorbereitung und privates Umziehen bereit."])]],
  ["Kann ich im Studio Make-up und Haare machen?", [faqList(["Ja, es gibt einen Make-up-Platz mit Haarprodukten, Föhn, Glätteisen und mehr."])]],
  ["Kann ich nach dem Shooting duschen?", [faqList(["Ja, eine Dusche mit Duschgel und Shampoo ist vorhanden."])]],
  ["Kann ich meine Kleidung bügeln?", [faqList(["Ja, Bügeleisen, Bügelbrett und Dampfglätter stehen bereit."])]],
  ["Gibt es Kaffee, Tee und Wasser?", [faqParagraph("Kaffee, Tee und Mineralwasser sind kostenlos verfügbar.")]]
];

const giftCardFaqCopy = {
  en: {
    studio: ["Do you offer gift cards?", "Yes. You can give a private selfie session, a studio membership voucher, or a photoshoot with one of our photographers."],
    glamour: ["Can I give a glamour or boudoir photoshoot as a gift?", "Yes. Choose a photoshoot gift card, and the recipient can use it for a glamour or boudoir session."],
    models: ["Can I give a model polaroids session as a gift?", "Yes. The recipient can use a photoshoot gift card for a model polaroids or digitals session."],
    link: "View gift cards"
  },
  hu: {
    studio: ["Lehet ajándékutalványt vásárolni?", "Igen. Ajándékozhatsz privát szelfifotózást, stúdiótagságot vagy fotózást az egyik fotósunkkal."],
    glamour: ["Ajándékozhatok glamour- vagy boudoirfotózást?", "Igen. A fotózás-ajándékutalványt a megajándékozott glamour- vagy boudoirfotózásra is beválthatja."],
    models: ["Ajándékozhatok modellpolaroid-fotózást?", "Igen. A megajándékozott a fotózás-ajándékutalványt modellpolaroid vagy digitals fotózásra is beválthatja."],
    link: "Ajándékutalványok megtekintése"
  },
  de: {
    studio: ["Bietet ihr Geschenkgutscheine an?", "Ja. Du kannst ein privates Selfie-Shooting, eine Studiomitgliedschaft oder ein Fotoshooting mit unserem Team verschenken."],
    glamour: ["Kann ich ein Glamour- oder Boudoir-Shooting verschenken?", "Ja. Die beschenkte Person kann einen Fotoshooting-Gutschein für ein Glamour- oder Boudoir-Shooting einlösen."],
    models: ["Kann ich ein Model-Polaroid-Shooting verschenken?", "Ja. Die beschenkte Person kann einen Fotoshooting-Gutschein für Model-Polaroids oder Digitals einlösen."],
    link: "Geschenkgutscheine ansehen"
  }
};

export function giftCardFaq(language, service) {
  const copy = giftCardFaqCopy[language] ?? giftCardFaqCopy.en;
  const [question, text] = copy[service];
  return [question, [
    { type: "paragraph", text },
    { type: "link", text: copy.link, href: localizedPath("/gift-cards", language), className: "text-link" }
  ]];
}

export const faqItemsFor = (page) => {
  const items = page.language === "de" ? faqItemsDe : page.language === "hu" ? faqItemsHu : faqItemsEn;
  const care = studioCare[page.language];
  return [
    ...items.slice(0, 5),
    [care.question, [faqParagraph(care.rentalBackdrop), faqParagraph(care.damage), faqParagraph(care.responsibility)]],
    ...items.slice(5, 15),
    giftCardFaq(page.language, "studio"),
    ...items.slice(15)
  ];
};

export const faqGroupsFor = (page) => {
  const headings = page.language === "de"
    ? ["Über das Studio", "Equipment & Technik", "Requisiten, Garderobe & Styling", "Buchung & Preise", "Kreativteam & Services", "Komfort"]
    : page.language === "hu"
    ? ["Az Aether Art Space stúdióról", "Felszerelés és technikai adatok", "Kellékek, ruhák és styling", "Foglalás és árak", "Rezidens művészek és szolgáltatások", "Kényelem"]
    : ["About aether art space studio", "Equipment & Technical", "Props, Wardrobe & Styling", "Booking & Pricing", "Resident Artists & Services", "Facilities & Comfort"];
  const ranges = [[0, 6], [6, 9], [9, 12], [12, 17], [17, 18], [18, 23]];
  const items = faqItemsFor(page);
  return headings.map((heading, index) => [naturalGerman(heading), naturalGerman(items.slice(ranges[index][0], ranges[index][1]))]);
};

export { navGroups, pageByPath, site };
