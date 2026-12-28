import { creativePrice } from "./creativePricing.mjs";
import { makeupPricing } from "./makeupPricing.mjs";
import { managedGalleries, weddingCategoryGalleries } from "./managedGalleries.mjs";

export const homeContent = {
  en: {
    eyebrow: "your new favourite photostudio",
    introHeading: "the studio space is perfected to host the creative process end-to-end",
    introCopy: "Whether you're a professional photographer or an amateur looking for a space to capture your vision, our studio is the perfect place for you. We have created our photostudio to nurture the creative process. If you are looking for a reliable model, outfits and of course the necessary technical assets like flashes and light modifiers, you can find it in our studio.",
    studioShowcaseTitle: "a space for creating art",
    studioShowcaseIntro: "Whether you're a professional photographer or an amateur looking for a space to capture your vision, our studio is the perfect place for you.",
    studioShowcaseBody: "We have created our photostudio to nurture the creative process. If you are looking for a reliable model, outfits and of course the necessary technical assets like flashes and light modifiers, you can find it in our studio.",
    studioShowcaseCta: "learn more about our studio",
    features: [
      ["spacious studio", "rent our studio for your creative projects and workshops for the best price in Budapest", "/studio", "more about the studio"],
      ["cameras & gear", "try out a new camera! We have a selection of digital and analogue cameras with some spare film too", "/equipment", "check out our equipment"],
      ["unique furniture", "our space is equipped with all kinds of chairs, tables and more that you can use for your shoots", "/props", "check out our furniture"],
      ["clothes & accessories", "need a unique outfit for your idea? Browse our collection of clothes from the wardrobe", "/props", "check out our wearables"],
      ["props", "we are hoarding props — sunglasses, hats, swords and whatever can spice up your shoot", "/props", "check out our props"],
      ["extras", "animal models, fog machine... things that get you inspired and you won't find elsewhere", "/props", "browse our props or animal models"]
    ],
    beginnerHeading: "first time in a studio?",
    beginnerLead: "we will show you around and teach you how to use our equipment!",
    beginnerQuote: "“I’d never touched a strobe light before. The team explained everything and even helped me set up.”",
    beginnerAttribution: "Anna, first-time portrait photographer",
    beginnerQuoteSecond: "“I was scared to book, but honestly—it felt like a creative playground with no pressure.”",
    beginnerAttributionSecond: "Márk, photography student",
    beginnerProof: ["We’ve worked with hundreds of beginners, first-time creatives, and solo artists.", "You’re in good hands."],
    beginnerSteps: ["Tell us your idea when booking", "We will recommend a setup", "You get help on-site", "You leave with great results"],
    beginnerCtaLead: "Book now",
    beginnerCtaTail: " and get beginner-friendly support!",
    artistsHeading: "our in-house artists",
    artistsLead: "Our resident artists for hire can help you realise your vision in our Budapest studio",
    artists: [
      ["photographers", "the resident photographers are available for a photoshoot in the studio in various styles and genres", "/photographers-budapest", "get to know our photographers"],
      ["models", "we have a list of reliable models that you can shoot in our studio for a discounted price", "/models-budapest", "get to know our models"],
      ["make-up artists", "you can get a make-up artist in-house for your shoot. our trusted MUAs cover various styles", "/make-up-artists", "get to know our MUAs"],
      ["stylists", "hire our stylists and personal brand designers for your photoshoot", "/stylists", "get to know our stylists"]
    ],
    photographersHeading: "book our photographers for your photoshoot",
    photographersCopy: "Our professional resident photographers are available in our Budapest studio in the following genres:",
    photographyServices: [
      ["commercial & product", "/commercial-photography-budapest", "learn more"],
      ["corporate\n& event", "/corporate-photography-budapest", "learn more"],
      ["business &\ncasual portrait", "/portrait-photography-budapest", "learn more"],
      ["fitness\n& yoga", "/fitness", "learn more"],
      ["glamour\n& boudoir", "/glamour-boudoir-photography-budapest", "learn more"],
      ["model digitals & portfolio", "/model-polaroids-budapest", "learn more"],
      ["wedding\nphotography", "/wedding-photography", "learn more"]
    ],
    packagesCopy: "photoshoot packages of all sizes starting from 39.000. HUF",
    bookingHeading: "Book the Studio",
    bookingLead: "Book our Budapest photo studio for your photoshoot, workshop or anything else:",
    bookingCards: [
      ["Photo Studio", "Book the studio for your photoshoot, workshop, or creative project.", "Book the Photo Studio"],
      ["Selfie Studio", "Shoot without a photographer! Book the selfie studio for yourself.", "Book the Selfie Studio"],
      ["Contact Us", "Need a photographer, make-up artist, model, or stylist? Send us a message through our contact form and we’ll help you put the right team together.", "Send us a Message"]
    ],
    bookingVariants: {
      all: {
        heading: "Book the Studio",
        lead: "Book our Budapest photo studio for your photoshoot, workshop or anything else:"
      },
      selfieContact: {
        heading: "Book the Selfie Studio",
        lead: "Book our selfie studio for a private photoshoot or contact us to book one of our artists:"
      },
      artists: {
        heading: "Book our Artists",
        lead: "Need a photographer, make-up artist, model, or stylist? Send us a message and we’ll help you put the right team together."
      },
      mentoring: {
        heading: "Sign Up for Mentoring",
        lead: "Send us an email if you want to participate in digital or analogue photography mentoring in our studio. If you feel like you need something else, we can tailor our services to your needs!",
        contactCard: ["Apply for Mentoring", "Tell us about your current skill level and what you want to achieve, or just ask us any questions.", "Send us a Message"]
      }
    }
  },
  hu: {
    eyebrow: "az új kedvenc fotóstudiód",
    introHeading: "a stúdiótér az alkotási folyamat köré van tökéletesítve elejétől végéig",
    introCopy: "Akár profi fotós, akár amatőr vagy, aki olyan helyet keres, ahol megvalósíthatod elképzeléseid, stúdiónk a tökéletes hely számodra. Fotóstúdiónkat úgy alakítottuk ki, hogy a teljes alkotási folyamatot támogassa és megkönnyítse. Találsz nálunk projektedhez ajánlott modelleket, ruhákat, kiegészítőket és természetesen szükséges technikai eszközöket, mint vakuk, fényformálók és kamerák.",
    studioShowcaseTitle: "tér az alkotáshoz",
    studioShowcaseIntro: "Akár profi fotós, akár amatőr vagy, aki olyan helyet keres, ahol megvalósíthatod elképzeléseid, stúdiónk a tökéletes hely számodra.",
    studioShowcaseBody: "Fotóstúdiónkat úgy alakítottuk ki, hogy a teljes alkotási folyamatot támogassa és megkönnyítse. Találsz nálunk projektedhez ajánlott modelleket, ruhákat, kiegészítőket és természetesen szükséges technikai eszközöket, mint vakuk, fényformálók és kamerák.",
    studioShowcaseCta: "bővebben a stúdióról",
    features: [
      ["tágas stúdiótér", "béreld ki stúdiónkat projektedhez vagy workshophoz a legjobb áron Budapesten", "/hu/studio", "bővebben a stúdióról"],
      ["kamerák és felszerelés", "próbálj ki egy új fényképezőgépet! Vakuk, digitális és analóg kamerák választékát kínáljuk helyben", "/hu/equipment", "nézd meg felszerelésünket"],
      ["különleges bútorok", "terünk fel van szerelkezve változatos bútorokkal, amelyeket felhasználhatsz a fotózásokhoz", "/hu/props", "nézd meg bútorainkat"],
      ["ruhák és kiegészítők", "egyedi ruhára, ékszerre van szükséged ötletedhez? Böngéssz a ruhatárunkból", "/hu/props", "válogass ruhatárunkból"],
      ["kellékek", "halmozzuk a kellékeket — napszemüveget, sapkát, kardot is találsz, ami feldobhatja a fotózást", "/hu/props", "nézd meg kellékeinket"],
      ["extrák", "állatmodellek, ködgép... olyan dolgok, amik inspirálnak, és amelyeket máshol nem találsz", "/hu/props", "kellékeink és kisállat modelleink"]
    ],
    beginnerHeading: "először jársz stúdióban?",
    beginnerLead: "Megmutatjuk a helyet és megtanítjuk, hogyan használd az eszközeinket!",
    beginnerQuote: "„Soha életemben nem használtam stúdióvakut. A csapat mindent elmagyarázott, sőt, a beállításban is segítettek.”",
    beginnerAttribution: "Anna, első alkalmas portréfotós",
    beginnerQuoteSecond: "„Féltem foglalni, de végül kreatív játszótérnek éreztem, minden nyomás nélkül.”",
    beginnerAttributionSecond: "Márk, fotográfia szakos hallgató",
    beginnerProof: ["Több száz kezdővel, első projektes alkotóval és művésszel dolgoztunk már együtt.", "Jó kezekben leszel."],
    beginnerSteps: ["Mondd el az ötleted foglaláskor!", "Mi ajánlunk hozzá egy megfelelő beállítást", "A helyszínen segítünk mindenben", "És elégedetten, szuper eredményekkel távozol"],
    beginnerCtaLead: "Foglalj most",
    beginnerCtaTail: ", és kérj segítséget első fotózásodhoz!",
    artistsHeading: "alkotóink",
    artistsLead: "Rezidens művészeink segítenek megvalósítani az elképzeléseid stúdiónkban.",
    artists: [
      ["fotósaink", "rezidens fotósok különféle stílusokban és műfajokban állnak rendelkezésedre a stúdióban", "/hu/photographers-budapest", "ismerd meg fotósainkat"],
      ["modelleink", "listánk megbízható modellekről, akikkel kedvezményes áron dolgozhatsz stúdiónkban", "/hu/models-budapest", "ismerd meg modelleinket"],
      ["sminkeseink", "házon belül kérhetsz sminkeset a fotózásodra. Sminkeseink különféle stílusokat fednek le", "/hu/make-up-artists", "ismerd meg sminkeseinket"],
      ["stylistjaink", "dolgozz stylistjeink, énmárka tervezőinkkel a következő fotózásodon", "/hu/stylists", "ismerd meg stylistjainkat"]
    ],
    photographersHeading: "foglald le fotósainkat fotózásodhoz",
    photographersCopy: "Professzionális rezidens fotósaink segítenek megvalósítani ötleteid budapesti stúdiónkban az alábbi műfajokban:",
    photographyServices: [
      ["reklám és termékfotózás", "/hu/commercial-photography-budapest", "bővebben..."],
      ["vállati és eseményfotózás", "/hu/corporate-photography-budapest", "bővebben..."],
      ["üzleti és személyes portré", "/hu/portrait-photography-budapest", "bővebben..."],
      ["fitnessz és jóga fotózás", "/hu/fitness", "bővebben..."],
      ["glamour\nés boudoir", "/hu/glamour-boudoir-photography-budapest", "bővebben..."],
      ["modell digitals és portfólió", "/hu/model-polaroids-budapest", "bővebben..."],
      ["esküvői\nfotózás", "/hu/wedding-photography", "bővebben..."]
    ],
    packagesCopy: "Fotózási csomagok minden méretben, fotósainkkal: 39 000 Ft-tól.",
    bookingHeading: "Foglald le a stúdiót",
    bookingLead: "Foglald le stúdiónkat egy fotózásra, vagy bármi másra.",
    bookingCards: [
      ["Fotóstudió", "Foglald le a stúdiót fotózáshoz, workshophoz vagy kreatív projektedhez.", "Foglald le a fotóstúdiót"],
      ["Szelfi stúdió", "Fotós nélkül fotóznál? Foglald le szelfi stúdiónkat, és készíts saját profi képeket.", "Foglald le a szelfi stúdiót"],
      ["Írj nekünk!", "Fotósra, sminkesre, modellre vagy stylistre van szükséged? Küldj üzenetet az űrlapon, és segítünk összeállítani a megfelelő csapatot.", "Üzenet küldése"]
    ],
    bookingVariants: {
      all: {
        heading: "Foglald le a stúdiót",
        lead: "Foglald le stúdiónkat egy fotózásra, vagy bármi másra."
      },
      selfieContact: {
        heading: "Foglald le a szelfi stúdiót",
        lead: "Foglald le a szelfi stúdiót privát fotózáshoz, vagy írj nekünk, ha alkotóinkkal dolgoznál:"
      },
      artists: {
        heading: "Foglald le alkotóinkat",
        lead: "Fotósra, sminkesre, modellre vagy stylistre van szükséged? Írj nekünk, és segítünk összeállítani a megfelelő csapatot."
      },
      mentoring: {
        heading: "Jelentkezz Mentor Programunkra",
        lead: "Dobj egy üzenetet emailben, ha szeretnél részt venni mentor programunkon digitális vagy analóg stúdiós fotózáshoz! Ha nem pont erre van szükséged, szólj és személyre szabjuk neked az ajánlatunkat.",
        contactCard: ["Jelentkezz mentorprogramunkra", "Írd meg, milyen szinten vagy, mit szeretnél elérni, vagy egyszerűen tedd fel a kérdéseidet.", "Üzenet küldése"]
      }
    }
  },
  de: {
    eyebrow: "dein neues Lieblings-Fotostudio",
    introHeading: "ein Studio, das den kreativen Prozess von Anfang bis Ende möglich macht",
    introCopy: "Ob du professionell fotografierst oder einfach einen Ort suchst, an dem deine Idee Gestalt annimmt: Unser Fotostudio ist genau dafür da. Wir haben es so eingerichtet, dass es kreative Prozesse unterstützt. Zuverlässige Models, Outfits und natürlich die nötige Technik – Blitze und Lichtformer – findest du bei uns im Studio.",
    studioShowcaseTitle: "Raum für Kunst",
    studioShowcaseIntro: "Ob du professionell fotografierst oder einfach einen Ort suchst, an dem deine Idee Gestalt annimmt: Unser Fotostudio ist genau dafür da.",
    studioShowcaseBody: "Wir haben unser Fotostudio so eingerichtet, dass es kreative Prozesse unterstützt. Zuverlässige Models, Outfits und natürlich die nötige Technik – Blitze und Lichtformer – findest du bei uns im Studio.",
    studioShowcaseCta: "mehr über unser Studio",
    features: [
      ["großzügiges Studio", "miete unser Studio für kreative Projekte und Workshops – zu fairen Preisen in Budapest", "/de/studio", "mehr über das Studio"],
      ["Kameras & Equipment", "probiere eine neue Kamera aus: Bei uns findest du digitale und analoge Kameras sowie passenden Film", "/de/equipment", "unser Equipment entdecken"],
      ["besondere Möbel", "Stühle, Tische und vieles mehr stehen dir für dein Shooting zur Verfügung", "/de/props", "unsere Möbel entdecken"],
      ["Kleidung & Accessoires", "du suchst ein besonderes Outfit für deine Idee? Stöbere in unserer Garderobe", "/de/props", "unsere Garderobe entdecken"],
      ["Requisiten", "Sonnenbrillen, Hüte, Schwerter und alles, was dein Shooting spannender macht – wir sammeln Requisiten", "/de/props", "unsere Requisiten entdecken"],
      ["Extras", "Tiermodels, Nebelmaschine und andere Dinge, die dich inspirieren und die du nicht überall findest", "/de/props", "Requisiten oder Tiermodels entdecken"]
    ],
    beginnerHeading: "zum ersten Mal in einem Studio?",
    beginnerLead: "wir zeigen dir alles und erklären dir, wie du unser Equipment nutzt!",
    beginnerQuote: "„Ich hatte vorher noch nie mit einem Studioblitz gearbeitet. Das Team hat mir alles erklärt und mir sogar beim Aufbau geholfen.“",
    beginnerAttribution: "Anna, Porträtfotografin beim ersten Studio-Shooting",
    beginnerQuoteSecond: "„Ich hatte Bedenken zu buchen, aber ehrlich gesagt fühlte es sich wie ein kreativer Spielplatz an – ganz ohne Druck.“",
    beginnerAttributionSecond: "Márk, Fotografie-Student",
    beginnerProof: ["Wir haben schon mit Hunderten Einsteiger:innen, kreativen Neulingen und Solo-Künstler:innen gearbeitet.", "Bei uns bist du in guten Händen."],
    beginnerSteps: ["Erzähl uns bei der Buchung von deiner Idee", "Wir empfehlen dir ein passendes Setup", "Du bekommst Hilfe vor Ort", "Du gehst mit starken Ergebnissen nach Hause"],
    beginnerCtaLead: "Jetzt buchen",
    beginnerCtaTail: " und einsteigerfreundliche Unterstützung bekommen!",
    artistsHeading: "unser Kreativteam",
    artistsLead: "Unser Kreativteam hilft dir, deine Idee in unserem Budapester Studio umzusetzen.",
    artists: [
      ["Fotograf:innen", "unsere Fotograf:innen im Studio stehen für Shootings in unterschiedlichen Stilen und Genres bereit", "/de/photographers-budapest", "unsere Fotograf:innen kennenlernen"],
      ["Models", "bei uns findest du zuverlässige Models, mit denen du zu einem vergünstigten Preis in unserem Studio fotografieren kannst", "/de/models-budapest", "unsere Models kennenlernen"],
      ["Make-up-Artists", "buche für dein Shooting einen Make-up-Artist direkt bei uns im Haus. Unser Team deckt viele Stilrichtungen ab", "/de/make-up-artists", "unsere Make-up-Artists kennenlernen"],
      ["Stylist:innen", "buche unsere Stylist:innen und Personal-Brand-Designer:innen für dein Fotoshooting", "/de/stylists", "unsere Stylist:innen kennenlernen"]
    ],
    photographersHeading: "buche unsere Fotograf:innen für dein Shooting",
    photographersCopy: "Unsere professionellen Fotograf:innen im Studio sind in unserem Budapester Studio für folgende Genres buchbar:",
    photographyServices: [
      ["Werbe- & Produktfotografie", "/de/commercial-photography-budapest", "mehr erfahren"],
      ["Unternehmens-\n& Eventfotografie", "/de/corporate-photography-budapest", "mehr erfahren"],
      ["Business- &\nLifestyle-Porträts", "/de/portrait-photography-budapest", "mehr erfahren"],
      ["Fitness-\n& Yogafotografie", "/de/fitness", "mehr erfahren"],
      ["Glamour\n& Boudoir", "/de/glamour-boudoir-photography-budapest", "mehr erfahren"],
      ["Model-Digitals & Portfolio", "/de/model-polaroids-budapest", "mehr erfahren"],
      ["Hochzeits-\nfotografie", "/de/wedding-photography", "mehr erfahren"]
    ],
    packagesCopy: "Fotoshooting-Pakete in jeder Größe – ab 39.000 HUF",
    bookingHeading: "Studio buchen",
    bookingLead: "Buche unser Fotostudio in Budapest für dein Shooting, deinen Workshop oder dein kreatives Projekt:",
    bookingCards: [
      ["Fotostudio", "Buche das Studio für dein Fotoshooting, deinen Workshop oder dein kreatives Projekt.", "Fotostudio buchen"],
      ["Selfie-Studio", "Fotografiere ohne Fotograf:in! Buche das Selfie-Studio ganz für dich.", "Selfie-Studio buchen"],
      ["Kontaktiere uns", "Du brauchst eine:n Fotograf:in, Make-up-Artist, ein Model oder eine:n Stylist:in? Schreib uns über das Kontaktformular – wir helfen dir, das richtige Team zusammenzustellen.", "Nachricht senden"]
    ],
    bookingVariants: {
      all: {
        heading: "Studio buchen",
        lead: "Buche unser Fotostudio in Budapest für dein Shooting, deinen Workshop oder dein kreatives Projekt:"
      },
      selfieContact: {
        heading: "Selfie-Studio buchen",
        lead: "Buche unser Selfie-Studio für ein privates Shooting oder kontaktiere uns, um eine:n unserer Künstler:innen zu buchen:"
      },
      artists: {
        heading: "Unsere Künstler:innen buchen",
        lead: "Du brauchst eine:n Fotograf:in, Make-up-Artist, ein Model oder eine:n Stylist:in? Schreib uns, und wir helfen dir, das richtige Team zusammenzustellen."
      },
      mentoring: {
        heading: "Für Mentoring anmelden",
        lead: "Schreib uns eine E-Mail, wenn du an unserem Mentoring für digitale oder analoge Fotografie im Studio teilnehmen möchtest. Du brauchst etwas anderes? Wir passen unser Angebot gern an deine Bedürfnisse an!",
        contactCard: ["Für Mentoring anmelden", "Erzähl uns von deinem aktuellen Stand und deinem Ziel – oder stell uns einfach deine Fragen.", "Nachricht senden"]
      }
    }
  }
};

export const studioContent = {
  en: {
    eyebrow: "our space and backdrops",
    heading: "Our studio in a nutshell:",
    paragraphs: [
      "The photo studio consists of two rooms with plenty of open space for creative work. With a ceiling height of 4+ meters, ideal for overhead shots, and 10 meters of distance from the background, you can take full-body shots even with a 105 mm focal length.",
      "If you arrive early, you can sit down in our reception area and have a coffee on us while you browse some photo books or prepare for your shoot. The studio opens from an enclosed court where smoking is allowed for guests."
    ],
    facts: [
      { lead: "two rooms", tail: " (both included in rental)" },
      { lead: "central location", tail: ", 1 minute from public transport" },
      { lead: "easy to find", tail: ", entrance from the court, ground floor" },
      { lead: "high ceiling", tail: " — 4.2m with strong suspension points" },
      { lead: "large shooting distance", tail: " — 10m from the backdrop" },
      { lead: "spacious rooms", tail: " — 60m2 shooting area" },
      { lead: "separate model dresser room", tail: " with make-up desk" },
      { lead: "coffee and drinks", tail: " are available" },
      { lead: "pet friendly", tail: "" },
      { lead: "music", tail: " on high quality sound system with bluetooth" },
      { lead: "shower", tail: " available for use" },
      { lead: "lots of props, clothes and furniture", tail: " available for free" }
    ],
    backdropHeading: "Backdrops",
    backdropCopy: "We offer a wide range of high-quality color paper backdrops, carefully maintained and frequently replaced to ensure they always look fresh. In addition, we have a selection of textile backdrops and a custom-built backdrop to suit any creative vision.",
    backdropCta: "Want something unique? Ask us to build the perfect set for you and with you — just share your vision, and we’ll bring it to life!",
    backdropList: ["Pure White", "Stone Grey", "Ultra Black", "Crimson", "Orange", "Deep Yellow", "Olive Green", "Ultramarine", "Blue Mist", "Orchid", "Coral", "Eggnog", "Nutmeg #67", "Dark Green Wall — 4m x 4m", "Moveable Crimson Wall — 2m x 1.2m", "Moveable Black Wall — 2m x 1.2m", "Crimson Textile Backdrop", "Teal Textile Backdrop", "Mustard Textile Backdrop x2", "Dark Blue Textile Backdrop x2"],
    backdropNote: "Our paper backdrops are 2.7m wide.\nOn request we can order any color that you wish."
  },
  hu: {
    eyebrow: "a helyiség és háttereink",
    heading: "Stúdiónk dióhéjban:",
    paragraphs: [
      "A fotóstúdió két szobából áll, rengeteg szabad térrel a kreatív munkához. A 4+ méteres belmagasság ideális felülnézeti felvételekhez, és a háttértől mért 10 méteres távolság lehetővé teszi, hogy teljes alakos képeket készíts akár 105 mm-es fókusztávolsággal is.",
      "Ha korábban érkezel, ihatsz egy kávét előterünkben, míg fotókönyveket lapozol vagy készülsz a fotózásodra. A stúdió egy zárt udvarból nyílik, ahol a vendégek számára engedélyezett a dohányzás."
    ],
    facts: [
      { lead: "két szoba", tail: " (mindkettő része a bérlésnek)" },
      { lead: "központi elhelyezkedés", tail: ", 1 percre a tömegközlekedéstől" },
      { lead: "könnyen megközelíthető", tail: ", földszinti bejárat az udvaron" },
      { lead: "nagy belmagasság", tail: " — 4.2m magas, függesztési pontokkal" },
      { lead: "hosszú lőtávolság", tail: " — 10m a háttértől" },
      { lead: "tágas szobák", tail: " — 60 m² stúdióterület" },
      { lead: "külön öltöző a modellnek", tail: " sminkasztallal" },
      { lead: "kávé és italok", tail: "" },
      { lead: "állatbarát", tail: "" },
      { lead: "zene", tail: " bakelitről vagy bluetoothos hangrendszerről" },
      { lead: "zuhanyzási lehetőség", tail: "" },
      { lead: "sok kellék, ruha és bútor", tail: " áll rendelkezésre ingyenesen" }
    ],
    backdropHeading: "Hátterek",
    backdropCopy: "Széles választékban kínálunk kiváló minőségű színes papír háttereket, amelyeket gondosan karbantartunk és gyakran cserélünk, hogy mindig frissnek tűnjenek. Ezen kívül többféle textil hátteret és egyedi építésű hátteret is kínálunk, hogy bármilyen kreatív víziót megvalósíthass.",
    backdropCta: "Szeretnél valami egyedit? Mi megépítjük a tökéletes szettet veled együttműködve — oszd meg velünk az elképzeléseidet, és mi életre keltjük!",
    backdropList: ["Pure White (Tiszta fehér)", "Stone Grey (Szikla szürke)", "Ultra Black (Ultra Fekete)", "Crimson (Bordó)", "Orange (Narancs)", "Deep Yellow (Mély-sárga)", "Olive Green (Olívazöld)", "Ultramarine (Ultramarin)", "Blue Mist (Kék Köd)", "Orchid (Orchidea)", "Coral (Korall)", "Eggnog (Tojáslikőr)", "Nutmeg #67 (Szerecsendió)", "Sötétzöld ál-fal — 4m x 4m", "Bordó ál-fal — 2m x 1,2m", "Fekete ál-fal — 2m x 1,2m", "Bordó textil háttér", "Türkiz textil háttér", "Mustársárga textil háttér", "Sötétkék textil háttér"],
    backdropNote: "Papír háttereink 2,7m szélesek.\nIgény szerint bármilyen további színt be tudunk szerezni."
  },
  de: {
    eyebrow: "unser Studio und unsere Hintergründe",
    heading: "Unser Studio auf einen Blick:",
    paragraphs: [
      "Das Fotostudio besteht aus zwei Räumen mit viel offenem Raum für kreatives Arbeiten. Mit einer Deckenhöhe von über 4 Metern – ideal für Aufnahmen von oben – und 10 Metern Abstand zum Hintergrund sind sogar Ganzkörperaufnahmen mit einer Brennweite von 105 mm möglich.",
      "Wenn du früher ankommst, kannst du es dir in unserem Empfangsbereich gemütlich machen. Kaffee geht auf uns, während du Fotobücher durchblätterst oder dich auf dein Shooting vorbereitest. Das Studio liegt an einem geschlossenen Innenhof; dort dürfen Gäste rauchen."
    ],
    facts: [
      { lead: "zwei Räume", tail: " (beide sind in der Miete enthalten)" },
      { lead: "zentrale Lage", tail: ", 1 Minute von öffentlichen Verkehrsmitteln entfernt" },
      { lead: "leicht zu finden", tail: ", ebenerdiger Eingang vom Innenhof" },
      { lead: "hohe Decke", tail: " – 4,2 m mit stabilen Aufhängepunkten" },
      { lead: "großer Aufnahmeabstand", tail: " – 10 m bis zum Hintergrund" },
      { lead: "großzügige Räume", tail: " – 60 m² Aufnahmefläche" },
      { lead: "separater Umkleideraum", tail: " mit Make-up-Platz" },
      { lead: "Kaffee und Getränke", tail: " stehen bereit" },
      { lead: "haustierfreundlich", tail: "" },
      { lead: "Musik", tail: " über ein hochwertiges Bluetooth-Soundsystem" },
      { lead: "Dusche", tail: " kann genutzt werden" },
      { lead: "viele Requisiten, Kleidung und Möbel", tail: " kostenlos verfügbar" }
    ],
    backdropHeading: "Hintergründe",
    backdropCopy: "Wir bieten eine große Auswahl hochwertiger Papierhintergründe in verschiedenen Farben. Wir pflegen und erneuern sie regelmäßig, damit sie immer frisch aussehen. Außerdem stehen Textilhintergründe und ein individuell gebauter Hintergrund für unterschiedlichste kreative Ideen bereit.",
    backdropCta: "Du suchst etwas Besonderes? Wir entwickeln und bauen mit dir das perfekte Set – erzähl uns einfach von deiner Idee, und wir setzen sie um!",
    backdropList: ["Reinweiß", "Steingrau", "Tiefschwarz", "Karmesinrot", "Orange", "Tiefgelb", "Olivgrün", "Ultramarin", "Nebelblau", "Orchidee", "Koralle", "Eierlikör", "Muskatnuss #67", "dunkelgrüne Wand – 4 m × 4 m", "bewegliche karmesinrote Wand – 2 m × 1,2 m", "bewegliche schwarze Wand – 2 m × 1,2 m", "karmesinroter Textilhintergrund", "petrolfarbener Textilhintergrund", "senfgelber Textilhintergrund ×2", "dunkelblauer Textilhintergrund ×2"],
    backdropNote: "Unsere Papierhintergründe sind 2,7 m breit.\nAuf Wunsch bestellen wir jede Farbe, die du dir wünschst."
  }
};

export const selfieContent = {
  en: {
    heroHeading: "Aether Selfie Studio\nBudapest’s Premier DIY Photo Experience",
    heroSubheading: "Take Control of Your Photoshoot",
    heroCopy: "The Aether Art Space Selfie Studio in the heart of Budapest offers a unique, self-service photo studio experience. Whether you're a content creator, influencer, couple, tourist, or just here for fun, this is the best place in Budapest to take professional-quality selfies and portraits without a photographer. You can also book a session for team building, business photos, or a fresh CV portrait.",
    heroCta: "Book Now",
    processHeading: "This is how the selfie studio works",
    processIntro: "The shoot is fully automated, and a team member is on-site if you need help.",
    processSteps: [
      ["Book through our system from home", "Find a time, choose a background and style."],
      ["Take pictures with a remote controller", "See yourself on our display the whole time."],
      ["Review the images instantly", "The display shows you every final picture."],
      ["Download your pictures from a gallery", "You will receive a link with all your pictures in an hour."]
    ],
    galleryHeading: "Selfies made in our studio",
    customizeHeading: "The only selfie studio in Budapest where you can customize your shoot",
    customizeCopy: "While most studios offer a fixed setup with little flexibility, we do things differently. At Aether Art Space, everything is designed around your vision. You’re not locked into a template — you choose the backdrop, the lighting, the framing. It’s your space, your rules.",
    controls: [
      ["choose a background you like", ["Green built set", "Pure White", "Stone Grey", "Black", "Blue Mist", "Orchid", "Ultramarine", "Deep Yellow", "Orange", "Crimson", "Coral", "Eggnog"], ["control-01", "control-02", "control-03", "control-04", "control-05", "control-06", "control-07", "control-08", "control-09", "control-10", "control-11", "control-12"]],
      ["choose a lighting style that fits you", ["Moody for dramatic shots", "Rembrandt for a classic look", "High fashion for edgy pics", "Blacklight"], ["control-13", "control-14", "control-15", "control-16"]],
      ["close ups or full body as you need", ["Portrait", "Waist up", "Full body"], ["control-17", "control-18", "control-19"]]
    ],
    benefitsHeading: "Why choose us for your selfies?",
    benefitsIntro: "In our automatic studio you will find everything for creative and professional photographs.",
    benefits: [
      ["custom backgrounds and props", "Choose from 10+ colored backgrounds and use our diverse selection of furniture and props."],
      ["make up desk and dressing room", "Get ready comfortably for your pictures with our make up desk. Hairspray, hair dryer and other useful stuff provided."],
      ["automatic professional lighting", "We have high quality lights that make you look your best. Preinstalled and adjusted so you don't have to do anything."],
      ["remote controlled camera", "Our camera stands on a tripod and shoots with a remote controller that you can hide in your palm."],
      ["private and discreet space", "You are alone in the studio space during the shoot and we can deliver your photos without looking at them."],
      ["get your pics before you arrive home", "After your shoot we quickly export and forward your photos, so you can access it within minutes after."]
    ],
    pricesHeading: "Friendliest prices in town",
    prices: [
      ["Mini Selfie Session", ["1–4 people", "unlimited pictures"], "10.990. HUF / 30 min", "price-01"],
      ["Selfie Session", ["1–4 people", "unlimited pictures"], "16.990 HUF / hour", "price-02"],
      ["Group selfie session", ["5 or more people", "unlimited pictures"], "3,990 HUF / person / hour"]
    ],
    retouching: { title: "Retouching service", description: "Get your favourite pictures professionally retouched", price: "5000 HUF / photo" },
    extrasHeading: "Extras",
    extras: [["Large Angel Wings", "HUF 8,000 per booking"], ["Live White Snake", "HUF 15,000", "let us know in advance please!"], ["Smoke machine", "HUF 5,000 per booking"]],
    szegedHeading: "Check out our location in Szeged!",
    szegedCopy: "Our Szeged mini selfie studio is the first one in the city.\n\nSame prices, same friendly atmosphere, and the same attention to detail—go check it out!",
    szegedCta: "Szeged Selfie Space"
  },
  hu: {
    heroHeading: "Aether Szelfi Studio\nBudapest legjobb csináld-magad fotóstudiója",
    heroSubheading: "Vedd át az irányítást fotózásod felett",
    heroCopy: "Az Aether Art Space Selfie Stúdió Budapest szívében egyedülálló, önkiszolgáló fotózási élményt kínál. Legyen szó tartalomgyártóról, influenszerről, párokról, turistákról vagy bárkiről, aki csak szórakozni szeretne – ez a legjobb hely Budapesten, ahol fotós nélkül is professzionális minőségű szelfiket és portrékat készíthetsz. Foglalhatsz csapatépítésre, üzleti fotózásra vagy új önéletrajzi portréhoz is.",
    heroCta: "Foglalj most",
    processHeading: "Így működik a szelfi stúdiónk",
    processIntro: "A fotózás teljesen automatizált, és a helyszínen kollégánk segít, ha szükséged van rá.",
    processSteps: [
      ["Foglalj otthonról az online rendszerünkben", "Válassz időpontot, hátteret és stílust."],
      ["Fotózz távirányítóval", "A kijelzőn végig látod magad."],
      ["Nézd vissza azonnal a fotókat", "A kijelzőn minden elkészült képet láthatsz."],
      ["Töltsd le a fotóidat a galériából", "Egy órán belül kapsz egy linket az összes fotódhoz."]
    ],
    galleryHeading: "Studiónkban készült szelfik",
    customizeHeading: "Az egyetlen szelfistúdió Budapesten, ahol személyre szabhatod a képeidet",
    customizeCopy: "Ilyen hely nincs még egy Budapesten. Míg más stúdiók előre meghatározott, sablonos beállításokat kínálnak, mi teljesen mást képviselünk. Az Aether Selfie Stúdióban minden a te elképzeléseid köré épül. Te választod ki a hátteret, a világítást, a képkivágást – ez a te tered, a te szabályaid.",
    controls: [
      ["válassz háttérszínt tetszésed szerint", ["Épített sötétzöld díszlet", "Tiszta fehér", "Szikla szürke", "Fekete", "Világoskék", "Orchidea lila", "Sötétkék", "Élénk Sárga", "Narancs", "Bordó", "Világos rózsaszín", "Világos bézs"], ["control-01", "control-02", "control-03", "control-04", "control-05", "control-06", "control-07", "control-08", "control-09", "control-10", "control-11", "control-12"]],
      ["válassz világítás stílust, ami megy hozzád", ["\"Moody\" a drámai hatásért", "\"Rembrandt\" a klasszikus világítás", "\"High fashion\" merész kinézetért", "vagy \"UV\""], ["control-13", "control-14", "control-15", "control-16"]],
      ["válassz képkivágást", ["Válassz \"Portré\"", "\"Deréktól felfele\"", "\"Teljes alakos\" kivágásaink közül - az utóbbi csoportoknak is alkalmas."], ["control-17", "control-18", "control-19"]]
    ],
    benefitsHeading: "Miért minket válassz a képeidhez?",
    benefitsIntro: "Automatizált stúdiónkban mindent megtalálsz, hogy kreatív és profi képek készüljenek rólad.",
    benefits: [
      ["színes hátterek, egyedi kellékek", "Válassz több mint 10 színes háttér közül, és használd változatos bútor- és kellékválasztékunkat!"],
      ["sminkasztal és öltöző szoba", "Készülj fel kényelmesen a fotózásra sminkasztalunknál! Hajlakk, hajszárító és sok más hasznos eszköz biztosított."],
      ["profi világítás és automatikus technika", "Prémium minőségű lámpák, hogy a legjobb formádat hozd. Előre be vannak állítva, így neked semmit sem kell tenned."],
      ["távirányítóval működő kamera", "A kameránk állványra van rögzítve, és egy tenyérben elrejthető távirányítóval tudsz fotózni."],
      ["privát és\ndiszkrét tér", "A fotózás alatt teljesen egyedül leszel a stúdióban, és akár láthatatlanul továbbküldjük a képeket neked."],
      ["megkapod a képeid mielőtt hazaérnél", "A fotózás után gyorsan exportáljuk és továbbítjuk a képeidet, így néhány percen belül már hozzáférhetsz."]
    ],
    pricesHeading: "Legjobb árak Budapesten",
    prices: [
      ["Mini Szelfi Fotózás", ["1–4 fő", "korlátlan kép"], "10.990. Ft / 30 perc", "price-01"],
      ["Szelfi fotózás", ["1–4 fő", "korlátlan kép"], "16.990. Ft / óra", "price-02"],
      ["Csoportos szelfi fotózás", ["5 főtől", "korlátlan kép"], "3 990 Ft / fő / óra"]
    ],
    retouching: { title: "Retusálás", description: "Retusáltasd ki magazin minőségre a kedvenc képeid.", price: "5.000. Ft / fotó" },
    extrasHeading: "Extrák",
    extras: [["Nagy Angyalszárny", "8 000 Ft/foglalás"], ["Élő fehér kígyó", "15 000 Ft", "Előzetes foglalás szükséges!"], ["Füstgép", "5 000 Ft/foglalás"]],
    szegedHeading: "Nézd meg a szegedi stúdiónkat is!",
    szegedCopy: "Megnyitottuk Szeged első szelfistúdióját!\n\nUgyanazok az árak, barátságos atmoszféra és a részletekre fordított figyelem vár, mint az első helyszínünkön. Nézd meg:",
    szegedCta: "Szeged Selfie Space"
  },
  de: {
    heroHeading: "Aether Selfie-Studio\nBudapests führendes DIY-Fotoerlebnis",
    heroSubheading: "Übernimm die Regie bei deinem Fotoshooting",
    heroCopy: "Das Aether Art Space Selfie-Studio im Herzen von Budapest bietet ein einzigartiges Self-Service-Erlebnis im Fotostudio. Ob Content Creator, Influencer:in, Paar, Tourist:in oder einfach zum Spaß: Hier kannst du in Budapest professionelle Selfies und Porträts aufnehmen – ganz ohne Fotograf:in. Du kannst das Studio auch fürs Teambuilding, für Businessfotos oder für ein neues Bewerbungsfoto buchen.",
    heroCta: "Jetzt buchen",
    processHeading: "So funktioniert das Selfie-Studio",
    processIntro: "Das Shooting läuft vollautomatisch ab. Wenn du Hilfe brauchst, ist jemand aus unserem Team vor Ort.",
    processSteps: [
      ["Buche von zu Hause aus online", "Wähle einen Termin, einen Hintergrund und einen Stil."],
      ["Fotografiere mit dem Fernauslöser", "Du siehst dich die ganze Zeit auf unserem Bildschirm."],
      ["Sieh dir deine Fotos sofort an", "Auf dem Bildschirm siehst du jedes fertige Foto."],
      ["Lade deine Fotos aus der Galerie herunter", "Innerhalb einer Stunde erhältst du einen Link zu all deinen Fotos."]
    ],
    galleryHeading: "Selfies aus unserem Studio",
    customizeHeading: "Das einzige Selfie-Studio in Budapest, in dem du dein Shooting individuell gestalten kannst",
    customizeCopy: "Die meisten Studios bieten ein festes Setup mit wenig Spielraum. Wir machen es anders: Im Aether Art Space dreht sich alles um deine Idee. Du bist nicht an eine Vorlage gebunden – du wählst Hintergrund, Licht und Bildausschnitt. Dein Raum, deine Regeln.",
    controls: [
      ["wähle einen Hintergrund, der dir gefällt", ["gebautes grünes Set", "Reinweiß", "Steingrau", "Schwarz", "Nebelblau", "Orchidee", "Ultramarin", "Tiefgelb", "Orange", "Karmesinrot", "Koralle", "Eierlikör"], ["control-01", "control-02", "control-03", "control-04", "control-05", "control-06", "control-07", "control-08", "control-09", "control-10", "control-11", "control-12"]],
      ["wähle einen Lichtstil, der zu dir passt", ["Moody für dramatische Aufnahmen", "Rembrandt für einen klassischen Look", "High Fashion für ausdrucksstarke Bilder", "Schwarzlicht"], ["control-13", "control-14", "control-15", "control-16"]],
      ["Nahaufnahme oder Ganzkörper – wie du es brauchst", ["Porträt", "Halbporträt", "Ganzkörper"], ["control-17", "control-18", "control-19"]]
    ],
    benefitsHeading: "Warum unser Selfie-Studio?",
    benefitsIntro: "In unserem automatisierten Studio findest du alles für kreative Fotos in professioneller Qualität.",
    benefits: [
      ["individuelle Hintergründe & Requisiten", "Wähle aus über 10 farbigen Hintergründen und nutze unsere vielseitige Auswahl an Möbeln und Requisiten."],
      ["Make-up-Platz & Umkleideraum", "Bereite dich entspannt an unserem Make-up-Platz auf deine Fotos vor. Haarspray, Föhn und weitere hilfreiche Dinge stehen bereit."],
      ["automatisches Profi-Licht", "Hochwertiges Licht setzt dich perfekt in Szene. Alles ist vorbereitet und eingestellt – du musst dich um nichts kümmern."],
      ["Kamera mit Fernauslöser", "Unsere Kamera steht auf einem Stativ und wird mit einem Fernauslöser ausgelöst, den du in deiner Handfläche verbergen kannst."],
      ["privater & diskreter Raum", "Während des Shootings bist du allein im Studio. Auf Wunsch schicken wir dir die Fotos, ohne sie anzusehen."],
      ["deine Fotos vor der Heimfahrt", "Nach deinem Shooting exportieren und senden wir deine Fotos schnell, sodass du innerhalb weniger Minuten darauf zugreifen kannst."]
    ],
    pricesHeading: "faire Preise in Budapest",
    prices: [
      ["Mini-Selfie-Session", ["1–4 Personen", "unbegrenzt viele Fotos"], "10.990 HUF / 30 Min.", "price-01"],
      ["Selfie-Session", ["1–4 Personen", "unbegrenzt viele Fotos"], "16.990 HUF / Stunde", "price-02"],
      ["Gruppen-Selfie-Shooting", ["Ab 5 Personen", "unbegrenzt viele Fotos"], "3.990 HUF / Person / Stunde"]
    ],
    retouching: { title: "Retusche", description: "Lass deine Lieblingsfotos professionell retuschieren.", price: "5.000 HUF / Foto" },
    extrasHeading: "Extras",
    extras: [["große Engelsflügel", "8.000 HUF pro Buchung"], ["lebende weiße Schlange", "15.000 HUF", "bitte vorher Bescheid geben!"], ["Nebelmaschine", "5.000 HUF pro Buchung"]],
    szegedHeading: "Entdecke auch unseren Standort in Szeged!",
    szegedCopy: "Unser Mini-Selfie-Studio in Szeged ist das erste der Stadt.\n\nDie gleichen Preise, die gleiche freundliche Atmosphäre und dieselbe Liebe zum Detail – schau vorbei!",
    szegedCta: "Szeged Selfie Space"
  }
};

export const selfieImages = {
  hero: { src: "/images/selfie/hero.jpg", width: 1800, height: 1200, alt: "Camera and lights in the Aether Selfie Studio" },
  process: [
    { src: "/images/selfie/process-01.jpg", width: 1800, height: 1012, alt: "Selfie studio camera and screen" },
    { src: "/images/selfie/process-02.jpg", width: 1800, height: 1012, alt: "Selfie studio setup" },
    { src: "/images/selfie/process-03.jpg", width: 1800, height: 1800, alt: "A visitor using the selfie studio" },
    { src: "/images/selfie/process-04.jpg", width: 1800, height: 1200, alt: "Selfie studio portrait session" }
  ],
  gallery: [
    { src: "/images/selfie/gallery-01.jpg", width: 1800, height: 1200, alt: "Selfie studio portrait" },
    { src: "/images/selfie/gallery-02.jpg", width: 1800, height: 1200, alt: "Creative selfie studio portrait" },
    { src: "/images/selfie/gallery-03.jpg", width: 1800, height: 1200, alt: "Selfie studio group portrait" },
    { src: "/images/selfie/gallery-04.jpg", width: 1200, height: 1800, alt: "Portrait made in the selfie studio" },
    { src: "/images/selfie/gallery-05.jpg", width: 1800, height: 1200, alt: "Selfie studio portrait with colored light" },
    { src: "/images/selfie/gallery-06.jpeg", width: 1800, height: 1800, alt: "Selfie studio creative portrait" },
    { src: "/images/selfie/gallery-07.jpeg", width: 1800, height: 1200, alt: "Selfie studio portrait" },
    { src: "/images/selfie/gallery-08.jpeg", width: 1800, height: 1200, alt: "Selfie studio portrait with props" },
    { src: "/images/selfie/gallery-09.jpeg", width: 1800, height: 1199, alt: "Selfie studio portrait" },
    { src: "/images/selfie/gallery-10.jpeg", width: 3936, height: 2648, alt: "Selfie studio portrait with black backdrop" }
  ],
  controls: new Map([
    ["control-01", { src: "/images/selfie/control-01.jpg", width: 500, height: 333, alt: "Green built set" }],
    ["control-02", { src: "/images/selfie/control-02.jpg", width: 500, height: 500, alt: "Pure white backdrop" }],
    ["control-03", { src: "/images/selfie/control-03.webp", width: 500, height: 500, alt: "Stone grey backdrop" }],
    ["control-04", { src: "/images/selfie/control-04.png", width: 500, height: 500, alt: "Black backdrop" }],
    ["control-05", { src: "/images/selfie/control-05.png", width: 500, height: 500, alt: "Blue mist backdrop" }],
    ["control-06", { src: "/images/selfie/control-06.jpg", width: 500, height: 500, alt: "Orchid backdrop" }],
    ["control-07", { src: "/images/selfie/control-07.webp", width: 500, height: 500, alt: "Ultramarine backdrop" }],
    ["control-08", { src: "/images/selfie/control-08.jpg", width: 500, height: 500, alt: "Deep yellow backdrop" }],
    ["control-09", { src: "/images/selfie/control-09.webp", width: 500, height: 500, alt: "Orange backdrop" }],
    ["control-10", { src: "/images/selfie/control-10.png", width: 500, height: 500, alt: "Crimson backdrop" }],
    ["control-11", { src: "/images/selfie/control-11.png", width: 500, height: 500, alt: "Coral backdrop" }],
    ["control-12", { src: "/images/selfie/control-12.png", width: 500, height: 500, alt: "Eggnog backdrop" }],
    ["control-13", { src: "/images/selfie/control-13.jpg", width: 400, height: 500, alt: "Moody lighting" }],
    ["control-14", { src: "/images/selfie/control-14.jpg", width: 333, height: 500, alt: "Rembrandt lighting" }],
    ["control-15", { src: "/images/selfie/control-15.jpg", width: 400, height: 500, alt: "High fashion lighting" }],
    ["control-16", { src: "/images/selfie/control-16.png", width: 500, height: 333, alt: "Blacklight" }],
    ["control-17", { src: "/images/selfie/control-17.jpg", width: 333, height: 500, alt: "Portrait framing" }],
    ["control-18", { src: "/images/selfie/control-18.jpg", width: 400, height: 500, alt: "Waist up framing" }],
    ["control-19", { src: "/images/selfie/control-19.jpg", width: 333, height: 500, alt: "Full body framing" }]
  ]),
  benefits: [
    { src: "/images/selfie/benefit-01.jpg", width: 900, height: 900, alt: "A sword prop in the selfie studio" },
    { src: "/images/selfie/benefit-02.jpg", width: 600, height: 900, alt: "Selfie studio make-up desk" },
    { src: "/images/selfie/benefit-03.jpg", width: 900, height: 900, alt: "Professional studio lights" },
    { src: "/images/selfie/benefit-04.jpg", width: 900, height: 900, alt: "Remote controlled camera" },
    { src: "/images/selfie/benefit-05.jpg", width: 600, height: 900, alt: "Private selfie studio space" },
    { src: "/images/selfie/benefit-06.jpg", width: 600, height: 900, alt: "Selfie studio image delivery" }
  ],
  prices: [
    { src: "/images/selfie/price-01.jpg", width: 600, height: 900, alt: "Selfie studio session" },
    { src: "/images/selfie/price-02.jpg", width: 900, height: 900, alt: "Selfie studio portrait" },
    { src: "/images/selfie/price-03.jpg", width: 900, height: 900, alt: "Retouched selfie studio portrait" }
  ]
};

export const studioImages = [
  { src: "/images/studio/floorplan.png", alt: "photostudio floorplan", width: 1435, height: 1111 }
];

export const studioGalleryImages = [
  { src: "/images/studio/gallery-01.jpg", alt: "A clean orderly photostudio with high ceiling and a backdrop in the distance.", width: 453, height: 302, layout: "wide" },
  { src: "/images/studio/gallery-02.jpg", alt: "Studio interior with a photo shoot in progress.", width: 310, height: 207, layout: "wide-small" },
  { src: "/images/studio/gallery-03.jpg", alt: "A high bookshelf full of props.", width: 138, height: 207, layout: "wide-small" },
  { src: "/images/studio/gallery-04.jpg", alt: "Studio reception area with a make-up desk.", width: 203, height: 306, layout: "tall" },
  { src: "/images/studio/gallery-05.jpg", alt: "Photo books and props in the studio.", width: 203, height: 203, layout: "square" },
  { src: "/images/studio/gallery-06.jpg", alt: "Make-up desk and mirror in the studio.", width: 235, height: 353, layout: "tall" },
  { src: "/images/studio/gallery-07.jpg", alt: "Studio interior with a camera and lighting.", width: 235, height: 156, layout: "short" },
  { src: "/images/studio/gallery-08.jpg", alt: "Studio interior with a photographer and model.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-09.jpg", alt: "White studio room with a backdrop.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-10.jpg", alt: "Studio corner with a camera and props.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-11.jpg", alt: "Photo studio interior with framed artwork.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-12.jpg", alt: "Studio room prepared for a photoshoot.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-13.jpg", alt: "Camera equipment in the studio.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-14.jpg", alt: "Studio furniture and equipment.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-15.jpg", alt: "Studio interior with a dark backdrop.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-16.jpg", alt: "Textile backdrop in the studio.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-17.jpg", alt: "Studio interior with camera equipment.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-18.jpg", alt: "Framed photography and seating in the studio.", width: 343, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-19.jpg", alt: "Photography equipment and props.", width: 342, height: 514, layout: "portrait" },
  { src: "/images/studio/gallery-20.jpg", alt: "Camera equipment on display.", width: 179, height: 267, layout: "final-small" },
  { src: "/images/studio/gallery-21.jpg", alt: "Film cameras and accessories.", width: 178, height: 267, layout: "final-small" },
  { src: "/images/studio/gallery-22.jpg", alt: "Studio furniture and framed photography.", width: 362, height: 242, layout: "final-wide" },
  { src: "/images/studio/gallery-23.jpg", alt: "Collection of cameras and studio equipment.", width: 771, height: 514, layout: "extra-wide" }
];

export const studioBackdropImages = [
  { src: "/images/studio/backdrop-01.jpg", alt: "Pure white paper backdrop" },
  { src: "/images/studio/backdrop-02.webp", alt: "Stone grey paper backdrop" },
  { src: "/images/studio/backdrop-03.png", alt: "Ultra black paper backdrop" },
  { src: "/images/studio/backdrop-04.png", alt: "Crimson paper backdrop" },
  { src: "/images/studio/backdrop-05.webp", alt: "Orange paper backdrop" },
  { src: "/images/studio/backdrop-06.webp", alt: "Deep yellow paper backdrop" },
  { src: "/images/studio/olive-green.png", alt: "Olive green paper backdrop" },
  { src: "/images/studio/backdrop-08.webp", alt: "Ultramarine paper backdrop" },
  { src: "/images/studio/backdrop-07.png", alt: "Blue mist paper backdrop" },
  { src: "/images/studio/backdrop-09.jpg", alt: "Orchid paper backdrop" },
  { src: "/images/studio/backdrop-10.png", alt: "Coral paper backdrop" },
  { src: "/images/studio/backdrop-11.png", alt: "Eggnog paper backdrop" },
  { src: "/images/studio/nutmeg-67.png", alt: "Nutmeg #67 paper backdrop" },
  { src: "/images/studio/backdrop-12.jpg", alt: "Dark green wall backdrop" },
  { src: "/images/studio/backdrop-13.jpg", alt: "Moveable crimson wall backdrop" },
  { src: "/images/studio/backdrop-14.jpg", alt: "Moveable black wall backdrop" },
  { src: "/images/studio/backdrop-15.jpg", alt: "Crimson textile backdrop" },
  { src: "/images/studio/backdrop-16.jpg", alt: "Teal textile backdrop" },
  { src: "/images/studio/backdrop-17.jpg", alt: "Mustard textile backdrop" },
  { src: "/images/studio/backdrop-18.jpg", alt: "Dark blue textile backdrop" }
];

const equipmentImage = (filename, alt) => ({ src: `/images/equipment/${filename}`, alt });
export const equipmentImages = {
  lightSources: [
    equipmentImage("A7305006.jpg", "strobe flash - Godox DP600III"),
    equipmentImage("A7304153.jpg", "A7304153.jpg"),
    equipmentImage("A7305000.jpg", "strobe flash - Godox MS300"),
    equipmentImage("A7306627.jpg", "A7306627.jpg"),
    equipmentImage("A7306772.jpg", "2x Godox SL200II")
  ],
  modifiers: [
    equipmentImage("A7304989.jpg", "light modifier - beauty dish"),
    equipmentImage("A7305471.jpg", "A7305471.jpg"),
    equipmentImage("A7309208.jpg", "A7309208.jpg"),
    equipmentImage("A7304988.jpg", "light modifier - octabox"),
    equipmentImage("A7305003.jpg", "light modifier - medium softbox"),
    equipmentImage("A7304991.jpg", "light modifier - strip"),
    equipmentImage("A7304980.jpg", "light modifier - snoot"),
    equipmentImage("A7304995.jpg", "light modifier - reflector dish"),
    equipmentImage("A7305059.jpg", "light modifier - reflector sheet"),
    equipmentImage("att_TZpjebbKyT4WQeKwOq105sNYDApO3xYrHu9-y4uZR2E.png", "reflector accessories"),
    equipmentImage("A7305053.jpg", "light modifier - reflective umbrella"),
    equipmentImage("A7305051.jpg", "light modifier - translucent umbrella")
  ],
  other: [
    equipmentImage("A7307384.jpg", "tripods and stands"),
    equipmentImage("A7302058-2.jpg", "A7302058-2.jpg"),
    equipmentImage("A7307393.jpg", "fog machine"),
    equipmentImage("A7303209_edited.jpg", "A7303209_edited.jpg"),
    equipmentImage("A7301405.jpg", "A7301405.jpg")
  ],
  cameras: [
    equipmentImage("A7307161.jpg", "digital camera - Sony A7iii"),
    equipmentImage("A7309387.jpg", "A7309387.jpg"),
    equipmentImage("A7304160.jpg", "A7304160.jpg"),
    equipmentImage("A7305078.jpg", "medium format analogue camera - Hasselblad 500C"),
    equipmentImage("A7304971.jpg", "analogue camera - Nikon EM"),
    equipmentImage("A7304972.jpg", "analogue camera - Chinon CE-4"),
    equipmentImage("A7304973.jpg", "analogue camera - Yashica FX-100"),
    equipmentImage("A7304159.jpg", "A7304159.jpg"),
    equipmentImage("A7304974.jpg", "analogue camera - FED2"),
    equipmentImage("A7305079.jpg", "analogue camera - Olympus MJU2"),
    equipmentImage("A7306773.jpg", "instant camera - Instax Mini 12"),
    equipmentImage("A7306774.jpg", "110 film camera - Kodak Ektra 12"),
    equipmentImage("A7306777.jpg", "simple compact 35mm camera - Carena Mini AF")
  ],
  lenses: [
    equipmentImage("A7307150.jpg", "Nikon mount lenses"),
    equipmentImage("A7307156.jpg", "M42 mount lenses"),
    equipmentImage("A7307151.jpg", "Pentax K mount lenses"),
    equipmentImage("A7307157.jpg", "Canon mount lenses"),
    equipmentImage("A7307163.jpg", "Canon mount lenses")
  ]
};

const equipmentCaption = (title, detail = "", price = "") => ({ title, detail, price });
export const equipmentCaptions = {
  de: {
    lightSources: [
      equipmentCaption("Godox DP600III", "Studioblitz"),
      equipmentCaption("2× Godox DP400III", "Studioblitze"),
      equipmentCaption("Godox MS300", "Studioblitz"),
      equipmentCaption("Nanlite FS-300C", "RGB-LED-Dauerlicht"),
      equipmentCaption("2× Godox SL200II", "LED-Dauerlicht")
    ],
    modifiers: [
      equipmentCaption("Beauty Dish", "mit Diffusor und Wabe"),
      equipmentCaption("Gobo", "mit zahlreichen Masken und Filtern"),
      equipmentCaption("Große Octabox", "150 cm, mit Diffusor"),
      equipmentCaption("Mittlere Octabox", "mit Diffusor und Grid"),
      equipmentCaption("2× mittlere Softbox", "mit Diffusor"),
      equipmentCaption("2× Stripbox", "mit Diffusor und Grid"),
      equipmentCaption("Snoot", "mit Wabe"),
      equipmentCaption("4× Reflektorschale", "mit Farbfolien und Klappen"),
      equipmentCaption("Reflektorflächen", "in verschiedenen Größen"),
      equipmentCaption("Reflektorzubehör", "Farbfolien"),
      equipmentCaption("Reflexschirm", ""),
      equipmentCaption("Durchlichtschirm", "")
    ],
    other: [
      equipmentCaption("Stative und Halterungen", "", "kostenlos"),
      equipmentCaption("Windmaschine", "", "kostenlos"),
      equipmentCaption("Nebelmaschine", "", "5.000 HUF pro Buchung"),
      equipmentCaption("Vorbereitungsequipment", "", "kostenlos"),
      equipmentCaption("Schwarzlicht", "", "kostenlos")
    ],
    cameras: [
      equipmentCaption("Sony A7III", "spiegellose Vollformat-Digitalkamera", "9.000 HUF/Stunde"),
      equipmentCaption("Canon 6D MKII", "digitale Vollformat-Spiegelreflexkamera", "9.000 HUF/Stunde"),
      equipmentCaption("Leica R3 – Safari E.", "35-mm-Filmkamera", "9.000 HUF/Stunde"),
      equipmentCaption("Hasselblad 500C", "Mittelformatkamera", "9.000 HUF/Stunde"),
      equipmentCaption("Nikon EM", "35-mm-Filmkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Chinon CE-4", "35-mm-Filmkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Yashica FX-100", "35-mm-Filmkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Yashica Lynx 5000E", "35-mm-Messsucherkamera", "5.000 HUF/Stunde"),
      equipmentCaption("FED2", "35-mm-Messsucherkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Olympus MJU2", "kompakte 35-mm-Filmkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Instax Mini 12", "Sofortbildkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Kodak Ektra 12", "110-Filmkamera", "5.000 HUF/Stunde"),
      equipmentCaption("Carena Mini AF", "einfache kompakte 35-mm-Filmkamera", "5.000 HUF/Stunde")
    ],
    lenses: [
      equipmentCaption("Objektive mit Nikon-Bajonett", "28 mm f/1.8, 85 mm f/1.8, 50 mm f/1.8 und weitere Objektive."),
      equipmentCaption("Objektive mit M42-Bajonett", "28 mm f/2.8, 50 mm f/1.8, 135 mm f/3.5 und weitere Objektive."),
      equipmentCaption("Objektive mit Pentax-K-Bajonett", "50 mm f/1.7 und Zoomobjektiv"),
      equipmentCaption("Objektive mit Canon-Bajonett", "Zoomobjektiv"),
      equipmentCaption("Objektive mit Canon-Bajonett", "Sigma 85 mm\nCanon-auf-Sony-Adapter")
    ]
  },
  en: {
    lightSources: [
      equipmentCaption("Godox DP600iii", "flash strobe"),
      equipmentCaption("2x Godox DP400iii", "flash strobe"),
      equipmentCaption("Godox MS300", "flash strobe"),
      equipmentCaption("Nanlite FS-300C", "RGB LED constant light lamp"),
      equipmentCaption("2x Godox SL200ii", "LED constant light lamp")
    ],
    modifiers: [
      equipmentCaption("Beauty Dish", "with diffuser & honeycomb grid"),
      equipmentCaption("Gobo", "with lots of masks and filters"),
      equipmentCaption("Large Octabox", "150cm with diffuser"),
      equipmentCaption("Medium Octabox", "with diffuser & grid"),
      equipmentCaption("Medium Softbox x2", "with diffuser"),
      equipmentCaption("Strip x2", "with diffuser & grid"),
      equipmentCaption("Snoot", "with honeycomb grid"),
      equipmentCaption("Reflector Dish x4", "with color gels & barn door"),
      equipmentCaption("Reflector Sheets", "in various sizes"),
      equipmentCaption("Reflector Accessories", "color gels"),
      equipmentCaption("Reflective Umbrella", "-"),
      equipmentCaption("Translucent Umbrella", "-")
    ],
    other: [
      equipmentCaption("Tripods & stands", "", "free"),
      equipmentCaption("Wind machine", "", "free"),
      equipmentCaption("Fog machine", "", "HUF 5,000 per booking"),
      equipmentCaption("Tools for prep", "", "free"),
      equipmentCaption("Blacklight", "", "free")
    ],
    cameras: [
      equipmentCaption("Sony A7III", "full frame mirrorless digital camera", "HUF 9,000/hour"),
      equipmentCaption("Canon 6D MKII", "full frame mirror digital camera", "HUF 9,000/hour"),
      equipmentCaption("Leica R3 - Safari E,", "35mm film mirror camera", "HUF 9,000/hour"),
      equipmentCaption("Hasselblad 500C", "medium format camera", "HUF 9,000/hour"),
      equipmentCaption("Nikon EM", "35mm film mirror camera", "HUF 5,000/hour"),
      equipmentCaption("Chinon CE-4", "35mm film mirror camera", "HUF 5,000/hour"),
      equipmentCaption("Yashica FX-100", "35mm film mirror camera", "HUF 5,000/hour"),
      equipmentCaption("Yashica Lynx 5000E", "35mm film rangefinder camera", "HUF 5,000/hour"),
      equipmentCaption("FED2", "35mm film rangefinder camera", "HUF 5,000/hour"),
      equipmentCaption("Olympus MJU2", "35mm film compact camera", "HUF 5,000/hour"),
      equipmentCaption("Instax Mini 12", "instant camera", "HUF 5,000/hour"),
      equipmentCaption("Kodak Ektra 12", "110 film camera", "HUF 5,000/hour"),
      equipmentCaption("Carena Mini AF", "simple compact 35mm camera", "HUF 5,000/hour")
    ],
    lenses: [
      equipmentCaption("Nikon mount lenses", "28mm f/1.8, 85mm f/1.8, 50mm f/1.8, and other lenses."),
      equipmentCaption("M42 mount lenses", "28mm f/2.8, 50mm f/1.8, 135mm f/3.5, and other lenses."),
      equipmentCaption("Pentax K mount lenses", "50mm 1.7 and Zoom Lens"),
      equipmentCaption("Canon mount lenses", "Zoom Lens"),
      equipmentCaption("Canon mount lenses", "Sigma 85mm\nCanon to Sony converter")
    ]
  },
  hu: {
    lightSources: [
      equipmentCaption("Godox DP600iii", "villanó vaku"),
      equipmentCaption("2x Godox DP400iii", "villanó vaku"),
      equipmentCaption("Godox MS300", "villanó vaku"),
      equipmentCaption("Nanlite FS-300C", "RGB LED - folyamatos fényű"),
      equipmentCaption("2x Godox SL200ii", "LED - folyamatos fényű")
    ],
    modifiers: [
      equipmentCaption("Beauty Dish", "diffúzorral és méhsejtráccsal"),
      equipmentCaption("Gobo", "rengeteg maszkkal és filterrel"),
      equipmentCaption("Nagy Octabox", "150cm-es diffúzorral"),
      equipmentCaption("Közepes Octabox", "diffúzorral és ráccsal"),
      equipmentCaption("Közepes Softbox - 2db", "diffúzorral"),
      equipmentCaption("Strip- 2db", "diffúzorral és ráccsal"),
      equipmentCaption("Snoot", "méhsejtráccsal"),
      equipmentCaption("Reflektor- 4db", "színes fóliákkal és fényterelőkkel"),
      equipmentCaption("Derítő", "különböző méretekben"),
      equipmentCaption("Reflektor kiegészítők", "színes fóliák"),
      equipmentCaption("Reflektív ernyő", "-"),
      equipmentCaption("Áttetsző ernyő", "-")
    ],
    other: [
      equipmentCaption("Tripodok és állványok", "", "ingyenes"),
      equipmentCaption("Szélgép", "", "ingyenes"),
      equipmentCaption("Ködgép", "", "5 000 Ft/foglalás"),
      equipmentCaption("Eszközök készülődéshez", "", "ingyenes"),
      equipmentCaption("UV lámpa", "", "ingyenes")
    ],
    cameras: [
      equipmentCaption("Sony A7III", "full frame mirrorless digitális fényképező", "9 000 Ft/óra"),
      equipmentCaption("Canon 6D MKII", "full frame tükörreflexes digitális fényképező", "9 000 Ft/óra"),
      equipmentCaption("Leica R3 - Safari E.", "35mm film kamera", "9 000 Ft/óra"),
      equipmentCaption("Hasselblad 500C", "középformátum", "9 000 Ft/óra"),
      equipmentCaption("Nikon EM", "35mm-es kamera", "5 000 Ft/óra"),
      equipmentCaption("Chinon CE-4", "35mm-es kamera", "5 000 Ft/óra"),
      equipmentCaption("Yashica FX-100", "35mm-es kamera", "5 000 Ft/óra"),
      equipmentCaption("Yashica Lynx 5000E", "35mm-es rangefinder kamera", "5 000 Ft/óra"),
      equipmentCaption("FED2", "35mm-es kamera", "5 000 Ft/óra"),
      equipmentCaption("Olympus MJU2", "kompakt 35mm-es", "5 000 Ft/óra"),
      equipmentCaption("Instax Mini 12", "instant kamera", "5 000 Ft/óra"),
      equipmentCaption("Kodak Ektra 12", "110-es filmes kamera", "5 000 Ft/óra"),
      equipmentCaption("Carena Mini AF", "egyszerű kompakt 35mm-es kamera", "5 000 Ft/óra")
    ],
    lenses: [
      equipmentCaption("Nikon bajonettes objektívek", "28mm f/1.8, 85mm f/1.8, 50mm f/1.8, és más objektívek."),
      equipmentCaption("M42 bajonettes lencsék", "28mm f/2.8, 50mm f/1.8, 135mm f/3.5, és más objektívek"),
      equipmentCaption("Pentax K bajonettes objektívek", "50mm 1.7 és zoom objektív"),
      equipmentCaption("Canon bajonettes lencsék", "Zoom objektív"),
      equipmentCaption("Canon objektívek", "Sigma 85mm\nCanon to Sony konverter")
    ]
  }
};

export const equipmentContent = {
  en: {
    heroHeading: "equipment",
    heroCopy: "our lights, cameras, lenses and other electronics that you can use for your studio session",
    sections: [
      { heading: "Light Sources", paragraphs: ["We chose powerful studio flash strobes and LED lights designed to provide consistent, professional lighting for every shot. They offer precise control over light intensity and direction, helping you create dramatic effects, highlight details, and shape the mood of your scene.", "Whether you're working with portraits, products, or creative compositions, our light sources ensure you get the perfect lighting every time—giving your photos that polished, studio-quality finish.", "If you don't have experience with this equipment yet, we are happy to help you!", "We keep on-camera flash triggers compatible with any brand of camera you may bring …and some sync cables for the old-school types."], galleries: [{ imageKey: "lightSources", info: "All light sources are included in the studio rent." }] },
      { heading: "Light Modifiers", paragraphs: ["Enhance your lighting with our wide range of modifiers, designed to control and soften light, create shadows, or add special effects. From softboxes to umbrellas, they allow you to shape the perfect lighting for any photoshoot."], galleries: [{ imageKey: "modifiers", info: "All light modifiers are included in the studio rent." }] },
      { heading: "Other equipment", paragraphs: ["We also offer a variety of additional equipment to complete your setup in our studio—including fog machines for atmospheric effects and sturdy tripods for steady shots."], galleries: [{ imageKey: "other" }] },
      { heading: "Cameras for Rent", paragraphs: ["Capture your vision with our selection of analog and digital cameras, lenses, and accessories, all available for your shoot. Whether you prefer the timeless charm of film or the flexibility of digital, we’ve got you covered. Choose from 35mm, medium format, and instant cameras, including our flagship Hasselblad 500C and Leica R3—icons of photographic excellence.", "With a variety of lenses and essential gear at your disposal, you can experiment freely and bring your creative ideas to life.", "Available for use in the studio, with assistance included."], galleries: [{ imageKey: "cameras" }] },
      { heading: "Lenses for Rent", paragraphs: ["You can use lenses in the studio either with a rented camera or on your own camera."], galleries: [{ imageKey: "lenses" }] }
    ]
  },
  de: {
    heroHeading: "Ausrüstung", heroCopy: "unsere Leuchten, Kameras, Objektive und weitere Elektronik, die du während deiner Studiosession nutzen kannst",
    sections: [
      { heading: "Lichtquellen", paragraphs: ["Wir haben leistungsstarke Studioblitze und LED-Leuchten ausgewählt, die bei jeder Aufnahme gleichmäßiges, professionelles Licht liefern. Mit ihnen lassen sich Intensität und Richtung präzise steuern, sodass du dramatische Effekte erzeugen, Details hervorheben und die Stimmung deiner Szene formen kannst.", "Ob Porträts, Produkte oder kreative Kompositionen: Unsere Lichtquellen sorgen jedes Mal für das passende Licht und geben deinen Fotos ein sorgfältig ausgearbeitetes Studio-Finish.", "Wenn du mit dieser Ausrüstung noch keine Erfahrung hast, helfen wir dir gern.", "Wir haben kameramontierte Funkauslöser, die mit jeder Kameramarke kompatibel sind, die du mitbringst – und auch einige Synchronkabel für ältere Kameratypen."], galleries: [{ imageKey: "lightSources", info: "Alle Lichtquellen sind in der Studiomiete enthalten." }] },
      { heading: "Lichtformer", paragraphs: ["Erweitere deine Lichtgestaltung mit unserer großen Auswahl an Lichtformern. Sie lenken und mildern das Licht, erzeugen Schatten oder besondere Effekte. Von Softboxen bis zu Schirmen kannst du damit für jedes Shooting das passende Licht formen."], galleries: [{ imageKey: "modifiers", info: "Alle Lichtformer sind in der Studiomiete enthalten." }] },
      { heading: "Weitere Ausrüstung", paragraphs: ["Wir bieten außerdem verschiedene zusätzliche Geräte für dein Studio-Setup, darunter Nebelmaschinen für atmosphärische Effekte und stabile Stative für ruhige Aufnahmen."], galleries: [{ imageKey: "other" }] },
      { heading: "Kameras zur Miete", paragraphs: ["Setze deine Vision mit unserer Auswahl an analogen und digitalen Kameras, Objektiven und Zubehör um – alles für dein Shooting verfügbar. Ob du den zeitlosen Charme von Film oder die Flexibilität digitaler Fotografie bevorzugst: Bei uns findest du beides. Wähle zwischen 35-mm-, Mittelformat- und Sofortbildkameras, darunter unsere Flaggschiffe Hasselblad 500C und Leica R3 – Ikonen der Fotografie.", "Mit verschiedenen Objektiven und essenzieller Ausrüstung kannst du frei experimentieren und deine kreativen Ideen verwirklichen.", "Zur Nutzung im Studio, Unterstützung inklusive."], galleries: [{ imageKey: "cameras" }] },
      { heading: "Objektive zur Miete", paragraphs: ["Du kannst die Objektive im Studio entweder mit einer gemieteten Kamera oder mit deiner eigenen Kamera verwenden."], galleries: [{ imageKey: "lenses" }] }
    ]
  },
  hu: {
    heroHeading: "felszerelés és kellékek",
    heroCopy: "fénytechnika, bérelhető kamerák, eszközök fotózáshoz és előkészületekhez",
    sections: [
      { heading: "Fényforrások", paragraphs: ["Professzionális világítótesteket választottunk, mert biztosítják a konzisztens, profi világítást minden egyes felvételhez.", "Ezek a vakuk és LEDek pontosan szabályozhatóak, így könnyedén irányíthatod a fény intenzitását és irányát, hogy drámai hatásokat, részleteket emelj ki, és formáld a jelenet hangulatát.", "Legyen szó portrékról, termékekről vagy kreatív kompozíciókról, a vakuink mindig a tökéletes világítást biztosítják, hogy a fotóid mindig kifinomultak, stúdióminőségűek legyenek.", "Ha még nem használtál ilyen eszközöket, szívesen segítünk!", "Bármilyen fényképezőgéppel kompatibilis vakukioldókat tartunk studiónkban ...és néhány szinkronkábelt is a régivágásúaknak."], galleries: [{ imageKey: "lightSources", info: "Minden fényforrás a stúdió bérleti díjának része." }] },
      { heading: "Fényformálók", paragraphs: ["A fényformálók segítenek a fény irányításában, lágyításában, árnyékok létrehozásában vagy különleges effektek hozzáadásában. Softboxoktól kezdve az ernyőkig, eszközeink lehetővé teszi, hogy a legjobb világítást alakítsd ki bármilyen fotózáshoz."], galleries: [{ imageKey: "modifiers", info: "Minden fényformáló a stúdió bérleti díjának része." }] },
      { heading: "További eszközök", paragraphs: ["stúdióban használható"], galleries: [{ imageKey: "other" }] },
      { heading: "Bérelhető Kamerák", paragraphs: ["Rögzítsd a víziódat analóg és digitális fényképezőgépeink, objektívjeink és kiegészítőink segítségével, mindegyik elérhető a fotózáshoz.", "Legyen szó a filmek időtlen varázsáról vagy a digitális fényképezés rugalmasságáról, nálunk mindkettőt megtalálod. Válassz 35mm-es, középformátumú vagy instant fényképezőgépek közül, köztük a zászlóshajóinkat, a Hasselblad 500C-t és a Leica R3-at, melyek a fényképezés kiválóságát képviselik.", "Számos objektív és alapvető felszerelés áll rendelkezésedre, hogy szabadon kísérletezhess és életre keltsd kreatív ötleteidet.", "kameráinkat studiónkban használhatod - asszisztencia az árban"], galleries: [{ imageKey: "cameras" }] },
      { heading: "Bérelhető objektívek", paragraphs: ["objektíveket a stúdióban használhatod kamera bérléssel vagy a saját fényképeződön"], galleries: [{ imageKey: "lenses" }] }
    ]
  }
};

const propsImageDimensions = {
  4: [720, 900], 8: [600, 900], 9: [600, 900], 10: [600, 900], 11: [720, 900],
  14: [600, 900], 17: [600, 900], 18: [600, 900], 20: [731, 900], 21: [900, 899],
  31: [899, 900], 36: [720, 900], 37: [720, 900], 39: [600, 900], 40: [720, 900],
  41: [900, 600], 42: [600, 900], 43: [600, 900], 48: [720, 900], 50: [600, 900],
  51: [600, 900], 52: [600, 900], 54: [600, 900], 55: [720, 900], 57: [720, 900],
  58: [720, 900], 59: [720, 900], 60: [720, 900], 69: [900, 899], 72: [720, 900],
  77: [720, 900], 82: [720, 900], 83: [720, 900], 84: [719, 900], 85: [720, 900]
};
const propsFurnitureCaptions = [
  ["neo-baroque chair from the 1900's", "You can use this prop in the studio for FREE!"],
  ["modern office chair from the 70's", "You can use this prop in the studio for FREE!"],
  ["Black colonial armchair", "You can use this prop in the studio for FREE!"],
  ["old germanic chair from the 20's", "3 chairs and a sofa in the set\n\nYou can use this prop in the studio for FREE!"],
  ["old germanic sofa from the 20's", "3 chairs and a sofa in the set\n\nYou can use this prop in the studio for FREE!"],
  ["rustic brown chair", "You can use this prop in the studio for FREE!"],
  ["retro chairs", "You can use this prop in the studio for FREE!"],
  ["vintage chair", "You can use this prop in the studio for FREE!"],
  ["modern barstool", "You can use this prop in the studio for FREE!"],
  ["vintage footstool", "You can use this prop in the studio for FREE!"],
  ["rustic table", "You can use this prop in the studio for FREE!"],
  ["Old black carpeted neo-baroque armchair", "Old black carpeted neo-baroque armchair. Can be used as a prop in the studio for free."],
  ["white chair", "You can use this prop in the studio for FREE!"],
  ["retro stools", "You can use this prop in the studio for FREE!"],
  ["pink chair", "You can use this prop in the studio for FREE!"],
  ["modern barstool", "You can use this prop in the studio for FREE!"],
  ["classic barstool", "You can use this prop in the studio for FREE!"],
  ["colonial carpeted chair", "You can use this prop in the studio for FREE!"],
  ["beanbag", "You can use this prop in the studio for FREE!"],
  ["dark grey fitness ball", "You can use this prop in the studio for FREE!"],
  ["white stool", "You can use this prop in the studio for FREE!"],
  ["white desk", "You can use this prop in the studio for FREE!"],
  ["ladders", "You can use this prop in the studio for FREE!"],
  ["retro rotating chair", "You can use this prop in the studio for FREE!"],
  ["retro stool", "You can use this prop in the studio for FREE!"]
];
const propsCollectionCaptions = [
  ["70x70cm white posing cube", "You can use this prop in the studio for FREE!"],
  ["Pink satin duvet covers with a mattress setup", "You can choose from many different covers for our bed setup - for free"],
  ["70's briefcase", "You can use this prop in the studio for FREE!"],
  ["Large Black Angel Wings", "You can use this prop in the studio for HUF 8,000 per booking or outside the studio for HUF 12,000/day."],
  ["Longsword", "Handcrafted artisanal longsword by a hungarian swordsmaker. Non-sharpened for safety."],
  ["retro phones in different colors", "An orange, red and a black old phone. Can be used in the studio for free."],
  ["Large Angel Wings", "The angel wings can be rented for HUF 8,000 per booking in the studio or HUF 10,000/day outside the studio.\n\nThe wings are handmade by a Hungarian artisan."],
  ["Claw gloves", "Two pairs of black opera-gloves with claws. Use it for free!"],
  ["fencing swords", "You can use this prop in the studio for FREE!"],
  ["vinyls", "You can use this prop in the studio for FREE!"],
  ["red devil's fork", "You can use this prop in the studio for FREE!"],
  ["french coronation sword replica", "You can use this prop in the studio for FREE!"],
  ["black angel wings", "You can use this prop in the studio for FREE!"],
  ["", "You can use this prop in the studio for FREE!"],
  ["250 liter aquarium", "You can use this prop in the studio for HUF 39,000 per booking."],
  ["Mattrace, bedsheets and baldachin", "You can use this prop in the studio for FREE!"],
  ["Old germanic dresser", "You can use this prop in the studio for FREE!"],
  ["Retro props", "You can use these props in the studio for FREE!"],
  ["Black satin boudoir setup", "You can use this prop in the studio for FREE!"],
  ["Red satin boudoir setup", "You can use this prop in the studio for FREE!"],
  ["spear", "You can use this prop in the studio for FREE!"],
  ["Tagged skateboard", "You can use this prop in the studio for FREE!"],
  ["Walking stick", "You can use this prop in the studio for FREE!"],
  ["Big Wooden Spoon", "You can use this prop in the studio for FREE!"],
  ["black scythe", "You can use this prop in the studio for FREE!"]
];
const propsWardrobeCaptions = [
  ["Wedding Dress", "XS-M size\nYou can rent the dress for 9000HUF in studio.\n\nIncludes a veil and a satin or lace gloves."],
  ["Chinese Qipao", "XS-M size\nYou can rent the qipao for 5000HUF in studio."],
  ["100 year old hungarian folk dress", "XS-M size\nYou can rent the dress for 9000HUF in studio."],
  ["Moroccan Dfina - gold and translucent", "S-L size\nYou can rent the dfina for 5000HUF in studio."],
  ["hungarian folk outfit for males", "S-M\nYou can rent the outfit for 5000HUF."],
  ["hungarian folk dress", "XS-M size\nYou can rent the dress for 5000HUF in studio."],
  ["hungarian folk dress", "XS-M size\nYou can rent the dress for 5000HUF in studio."],
  ["maternity dress", "You can rent the dress for 5000HUF in studio."],
  ["pregnancy dress", "You can rent the dress for 5000HUF in studio."],
  ["", "You can rent the dress for 5000HUF in studio."],
  ["White-Blue Dress", "You can use this outfit in the studio for FREE!"],
  ["long latex coat", "You can use this outfit in the studio for FREE!"],
  ["holo jacket", "You can use this outfit in the studio for FREE!"],
  ["neon miniskirt", "You can use this outfit in the studio for FREE!"],
  ["silver jacket", "You can use this outfit in the studio for FREE!"],
  ["snake pattern jumper", "You can use this outfit in the studio for FREE!"],
  ["black tulle miniskirt", "You can use this outfit in the studio for FREE!"],
  ["long dark coloured skirt", "You can use this outfit in the studio for FREE!"],
  ["silver dress", "You can use this outfit in the studio for FREE!"],
  ["", "You can rent the dress for 5000HUF in studio."],
  ["golden top", "You can use this outfit in the studio for FREE!"],
  ["retro blazer", "You can use this outfit in the studio for FREE!"],
  ["Fur coat", "Long faux-fur coat. Use it for free in the studio or rent it for use outside the studio!"],
  ["vintage folk male outfit", "You can use this outfit in the studio for FREE!"],
  ["see-through black dress", "You can use this outfit in the studio for FREE!"],
  ["leather biker jacket", "You can use this outfit in the studio for FREE!"],
  ["translucent top", "You can use this outfit in the studio for FREE!"],
  ["finger armor", "You can use this outfit in the studio for FREE!"],
  ["silver handbag", "You can use this outfit in the studio for FREE!"],
  ["Lace shoulder accessory", "Off-white lace shoulder accessory. Use it for free in the studio or rent it for use outside the studio!"],
  ["bunny ears", "You can use this outfit in the studio for FREE!"],
  ["rococo handfan", "You can use this outfit in the studio for FREE!"],
  ["large black handfan", "You can use this outfit in the studio for FREE!"],
  ["white lace chokers", "You can use this outfit in the studio for FREE!"],
  ["white lacy handfan", "You can use this outfit in the studio for FREE!"]
];
const propsCaption = (title, detail, price = "") => ({ title, detail, price });
const propsCaptionsDe = {
  furniture: [
    ["Neobarocker Stuhl aus den 1900er-Jahren", "Kostenlos im Studio nutzbar."], ["Moderner Bürostuhl aus den 1970ern", "Kostenlos im Studio nutzbar."], ["Schwarzer Kolonial-Sessel", "Kostenlos im Studio nutzbar."], ["Alter germanischer Stuhl aus den 1920ern", "Drei Stühle und ein Sofa als Set. Kostenlos im Studio nutzbar."], ["Altes germanisches Sofa aus den 1920ern", "Drei Stühle und ein Sofa als Set. Kostenlos im Studio nutzbar."], ["Rustikaler brauner Stuhl", "Kostenlos im Studio nutzbar."], ["Retro-Stühle", "Kostenlos im Studio nutzbar."], ["Vintage-Stuhl", "Kostenlos im Studio nutzbar."], ["Moderner Barhocker", "Kostenlos im Studio nutzbar."], ["Vintage-Fußhocker", "Kostenlos im Studio nutzbar."], ["Rustikaler Tisch", "Kostenlos im Studio nutzbar."], ["Schwarzer, gepolsterter Neobarock-Sessel", "Kostenlos im Studio als Requisite nutzbar."], ["Weißer Stuhl", "Kostenlos im Studio nutzbar."], ["Retro-Hocker", "Kostenlos im Studio nutzbar."], ["Rosa Stuhl", "Kostenlos im Studio nutzbar."], ["Moderner Barhocker", "Kostenlos im Studio nutzbar."], ["Klassischer Barhocker", "Kostenlos im Studio nutzbar."], ["Gepolsterter Kolonialstuhl", "Kostenlos im Studio nutzbar."], ["Sitzsack", "Kostenlos im Studio nutzbar."], ["Dunkelgrauer Gymnastikball", "Kostenlos im Studio nutzbar."], ["Weißer Hocker", "Kostenlos im Studio nutzbar."], ["Weißer Schreibtisch", "Kostenlos im Studio nutzbar."], ["Leitern", "Kostenlos im Studio nutzbar."], ["Drehstuhl im Retro-Stil", "Kostenlos im Studio nutzbar."], ["Retro-Hocker", "Kostenlos im Studio nutzbar."]
  ],
  collection: [
    ["Weißer 70×70-cm-Posierwürfel", "Kostenlos im Studio nutzbar."], ["Rosa Satin-Bettwäsche mit Matratze", "Für das Bett-Set stehen verschiedene Bezüge kostenlos zur Auswahl."], ["Aktentasche aus den 1970ern", "Kostenlos im Studio nutzbar."], ["Große schwarze Engelsflügel", "Im Studio oder außerhalb mietbar.", "8.000 HUF pro Buchung im Studio · 12.000 HUF/Tag außerhalb"], ["Langschwert", "Handgefertigtes, stumpfes Langschwert eines ungarischen Schwertmachers."], ["Retro-Telefone in verschiedenen Farben", "Orangefarbenes, rotes und schwarzes Vintage-Telefon. Kostenlos im Studio nutzbar."], ["Große Engelsflügel", "Handgefertigte Flügel eines ungarischen Kunsthandwerkers; im Studio oder außerhalb mietbar.", "8.000 HUF pro Buchung im Studio · 10.000 HUF/Tag außerhalb"], ["Handschuhe mit Krallen", "Zwei Paar schwarze Opernhandschuhe mit Krallen. Kostenlos nutzbar."], ["Fechtschwerter", "Kostenlos im Studio nutzbar."], ["Schallplatten", "Kostenlos im Studio nutzbar."], ["Rote Teufelsgabel", "Kostenlos im Studio nutzbar."], ["Replik eines französischen Krönungsschwerts", "Kostenlos im Studio nutzbar."], ["Schwarze Engelsflügel", "Kostenlos im Studio nutzbar."], ["Dekoratives Objekt", "Kostenlos im Studio nutzbar."], ["250-Liter-Aquarium", "Im Studio für ein Shooting mietbar.", "39.000 HUF pro Buchung"], ["Matratze, Bettwäsche und Baldachin", "Kostenlos im Studio nutzbar."], ["Alte germanische Kommode", "Kostenlos im Studio nutzbar."], ["Retro-Requisiten", "Kostenlos im Studio nutzbar."], ["Schwarzes Satin-Boudoir-Set", "Kostenlos im Studio nutzbar."], ["Rotes Satin-Boudoir-Set", "Kostenlos im Studio nutzbar."], ["Speer", "Kostenlos im Studio nutzbar."], ["Markiertes Skateboard", "Kostenlos im Studio nutzbar."], ["Gehstock", "Kostenlos im Studio nutzbar."], ["Großer Holzlöffel", "Kostenlos im Studio nutzbar."], ["Schwarze Sense", "Kostenlos im Studio nutzbar."]
  ],
  wardrobe: [
    ["Brautkleid", "Größe XS–M. Mit Schleier sowie Satin- oder Spitzenhandschuhen.", "9.000 HUF pro Buchung im Studio"], ["Chinesischer Qipao", "Größe XS–M.", "5.000 HUF pro Buchung im Studio"], ["100 Jahre altes ungarisches Trachtenkleid", "Größe XS–M.", "9.000 HUF pro Buchung im Studio"], ["Marokkanische Dfina – goldfarben und transparent", "Größe S–L.", "5.000 HUF pro Buchung im Studio"], ["Ungarische Männertracht", "Größe S–M.", "5.000 HUF pro Buchung im Studio"], ["Ungarisches Trachtenkleid", "Größe XS–M.", "5.000 HUF pro Buchung im Studio"], ["Ungarisches Trachtenkleid", "Größe XS–M.", "5.000 HUF pro Buchung im Studio"]
  ],
  wardrobeFree: [
    ["Weiß-blaues Kleid", "Kostenlos im Studio nutzbar."], ["Langer Latex-Mantel", "Kostenlos im Studio nutzbar."], ["Holografische Jacke", "Kostenlos im Studio nutzbar."], ["Neon-Minirock", "Kostenlos im Studio nutzbar."], ["Silberne Jacke", "Kostenlos im Studio nutzbar."], ["Pullover mit Schlangenmuster", "Kostenlos im Studio nutzbar."], ["Schwarzer Tüll-Minirock", "Kostenlos im Studio nutzbar."], ["Langer dunkler Rock", "Kostenlos im Studio nutzbar."], ["Silbernes Kleid", "Kostenlos im Studio nutzbar."], ["Besonderes Kleid", "Im Studio mietbar.", "5.000 HUF pro Buchung im Studio"], ["Goldfarbenes Top", "Kostenlos im Studio nutzbar."], ["Retro-Blazer", "Kostenlos im Studio nutzbar."], ["Kunstpelzmantel", "Langer Kunstpelzmantel. Kostenlos im Studio nutzbar oder zur externen Nutzung mietbar."], ["Vintage-Männertracht", "Kostenlos im Studio nutzbar."], ["Transparentes schwarzes Kleid", "Kostenlos im Studio nutzbar."], ["Leder-Bikerjacke", "Kostenlos im Studio nutzbar."], ["Transparentes Oberteil", "Kostenlos im Studio nutzbar."], ["Fingerrüstung", "Kostenlos im Studio nutzbar."], ["Silberne Handtasche", "Kostenlos im Studio nutzbar."], ["Spitzen-Schulteraccessoire", "Cremefarbenes Spitzenaccessoire. Kostenlos im Studio nutzbar oder zur externen Nutzung mietbar."], ["Hasenohren", "Kostenlos im Studio nutzbar."], ["Rokoko-Fächer", "Kostenlos im Studio nutzbar."], ["Großer schwarzer Fächer", "Kostenlos im Studio nutzbar."], ["Weiße Spitzen-Choker", "Kostenlos im Studio nutzbar."], ["Weißer Spitzenfächer", "Kostenlos im Studio nutzbar."]
  ]
};
export const propsCaptions = Object.fromEntries(Object.entries(propsCaptionsDe).map(([key, captions]) => [key, captions.map(([title, detail, price]) => propsCaption(title, detail, price))]));
const propsImageSet = (start, count, alt, captions = null) => Array.from({ length: count }, (_, index) => {
  const [width, height] = propsImageDimensions[start + index] ?? [900, 900];
  const caption = captions?.[index];
  return {
    src: `/images/props/image-${start + index}.jpg`,
    alt: caption?.[0] || alt,
    ...(captions ? { title: caption?.[0] || "", description: caption?.[1] || "" } : {}),
    width,
    height
  };
});
export const propsImages = {
  wardrobe: propsImageSet(1, 7, "Wardrobe piece at aether art space", propsWardrobeCaptions.slice(0, 7)),
  wardrobeFree: propsImageSet(11, 25, "Clothing item available in the studio", propsWardrobeCaptions.slice(10, 35)),
  collection: propsImageSet(36, 25, "Photo prop at aether art space", propsCollectionCaptions),
  furniture: propsImageSet(61, 25, "Furniture piece at aether art space", propsFurnitureCaptions)
};

export const propsContent = {
  en: {
    heroHeading: "props",
    heroCopy: "furniture, unique clothing items, jewellery and small- to medium-sized props that you can use for your creative shoots in our studio",
    sections: [
      { heading: "The Prop Collection", subheading: "Unique Props to Elevate Your Photoshoot", paragraphs: ["Take your photoshoot to the next level with our curated collection of unique props. Whether it’s a dramatic sword, a red devil’s pitchfork, vintage suitcases, or other unexpected treasures, these pieces are here to add depth, storytelling, and personality to your shots.", "Whether you're crafting a fantasy-inspired portrait, a cinematic scene, or a bold artistic statement, these props are yours to explore. Let your imagination run wild and bring your vision to life!"], galleries: [{ imageKey: "collection", info: "you can use all items for your photoshoot for free" }] },
      { heading: "The Wardrobe", subheading: "Unique Outfits & Accessories for Your Photoshoot", paragraphs: ["Unlock endless creative possibilities with our carefully curated wardrobe, available for all photoshoots at our Budapest studio. From vintage gowns and avant-garde fashion to statement jewelry and unique accessories, our collection is designed to inspire and enhance your visual storytelling.", "Whether you're a photographer, model, or artist, you can freely explore and use these pieces to bring your vision to life. No limits, just pure creative freedom—step in and transform your shoot."], galleries: [{ imageKey: "wardrobe", title: "Unique outfits for rent", info: "unique clothing items are available for rent in the studio - or even to take away", infoPrice: "5000-9000 HUF" }, { imageKey: "wardrobeFree", title: "More outfits in the studio", info: "these outfits can be used for free in the studio - or as a rental to take away" }] },
      { heading: "The Furniture Collection", subheading: "Authentic Pieces with Character", paragraphs: ["Set the perfect mood for your photoshoot with our diverse furniture collection. From sleek modern designs to retro gems and original antique pieces, each item carries its own story and atmosphere. No replicas—just real, character-filled pieces that add depth, texture, and emotion to your scene.", "If you're going for timeless elegance, vintage nostalgia, or contemporary edge, our furniture is here to help shape your vision."], galleries: [{ imageKey: "furniture", info: "Furniture is available in the studio free of charge." }] }
    ]
  },
  de: {
    heroHeading: "Requisiten", heroCopy: "Möbel, besondere Kleidungsstücke, Schmuck und kleine bis mittelgroße Requisiten, die du für kreative Shootings in unserem Studio verwenden kannst",
    sections: [
      { heading: "Die Requisitenkollektion", subheading: "Besondere Requisiten für dein Fotoshooting", paragraphs: ["Bring dein Fotoshooting mit unserer sorgfältig ausgewählten Requisitenkollektion auf das nächste Level. Ob ein dramatisches Schwert, eine rote Teufelsgabel, Vintage-Koffer oder andere unerwartete Schätze: Diese Stücke geben deinen Bildern Tiefe, Geschichte und Persönlichkeit.", "Ob du ein Fantasy-Porträt, eine filmische Szene oder ein mutiges künstlerisches Statement entwickelst – diese Requisiten stehen dir zur Verfügung. Lass deiner Fantasie freien Lauf und verwirkliche deine Vision."], galleries: [{ imageKey: "collection", info: "Du kannst alle Gegenstände für dein Fotoshooting kostenlos nutzen." }] },
      { heading: "Die Garderobe", subheading: "Besondere Outfits und Accessoires für dein Fotoshooting", paragraphs: ["Entdecke unzählige kreative Möglichkeiten mit unserer sorgfältig kuratierten Garderobe für alle Shootings in unserem Budapester Studio. Von Vintage-Kleidern und avantgardistischer Mode bis zu auffälligem Schmuck und besonderen Accessoires: Unsere Kollektion soll inspirieren und dein visuelles Storytelling bereichern.", "Ob Fotograf:in, Model oder Künstler:in – du kannst diese Stücke frei erkunden und nutzen, um deine Vision umzusetzen. Keine Grenzen, nur kreative Freiheit: Komm herein und verwandle dein Shooting."], galleries: [{ imageKey: "wardrobe", title: "Besondere Outfits zur Miete", info: "Besondere Kleidungsstücke können im Studio gemietet oder auch mitgenommen werden.", infoPrice: "5.000–9.000 HUF" }, { imageKey: "wardrobeFree", title: "Weitere Outfits im Studio", info: "Diese Outfits kannst du im Studio kostenlos nutzen oder für externe Nutzung mieten." }] },
      { heading: "Die Möbelkollektion", subheading: "Authentische Stücke mit Charakter", paragraphs: ["Schaffe die passende Stimmung für dein Shooting mit unserer vielfältigen Möbelkollektion. Von klaren modernen Designs über Retro-Schätze bis zu originalen Antiquitäten trägt jedes Stück seine eigene Geschichte und Atmosphäre. Keine Repliken – nur echte, charaktervolle Objekte, die deiner Szene Tiefe, Textur und Emotion verleihen.", "Ob zeitlose Eleganz, Vintage-Nostalgie oder ein zeitgemäßer Look: Unsere Möbel helfen dir, deine Vision zu gestalten."], galleries: [{ imageKey: "furniture", info: "Möbel stehen im Studio kostenlos zur Verfügung." }] }
    ]
  },
  hu: {
    heroHeading: "kellékek",
    heroCopy: "bútorok, egyedi ruházati cikkek, ékszerek és kis méretű kellékek, amelyeket stúdiónkban felhasználhatsz kreatív fotózásaidhoz",
    sections: [
      { heading: "A kellékgyűjtemény", subheading: "Egyedi kellékek a fotózáshoz", paragraphs: ["Legyen szó egy drámai kardról, egy vörös ördögvilláról, vintage bőröndökről vagy más váratlan kincsekről, ezek a darabok mélységet, történetet és karaktert adnak a képeidhez.", "Akár egy fantasy ihlette portrét, egy filmes jelenetet vagy egy merész művészi kompozíciót alkotsz, a kellékeinket szabadon használhatod, hogy tökéletessé tedd a víziódat!"], galleries: [{ imageKey: "collection", info: "Kiegészítőinket ingyenesen használhatod a fotózásodhoz." }] },
      { heading: "A ruhatár", subheading: "Egyedi ruhák és kiegészítők a fotózáshoz", paragraphs: ["Vintage ruhák, avantgárd divat, látványos ékszerek és egyedi kiegészítők – a kollekciónk azért van, hogy inspiráljon és segítsen életre kelteni a vizuális történetmesélésedet.", "Legyél fotós, modell vagy művész, bátran válogathatsz és használhatod ezeket a darabokat, hogy megvalósítsd a víziódat. Nincsenek szabályok, csak tiszta kreatív szabadság – lépj be, és alakítsd át a fotózásodat!"], galleries: [{ imageKey: "wardrobe", title: "Különleges ruhák bérlésre", info: "Egyedi ruháinkat a stúdióban bérelheted, vagy akár el is viheted.", infoPrice: "5000–9000 HUF" }, { imageKey: "wardrobeFree", title: "További ruhák a stúdióban", info: "Ezeket a ruhákat ingyenesen használhatod a stúdióban, vagy bérlésre el is viheted." }] },
      { heading: "A bútorkollekció", subheading: "Autentikus, karakteres darabok", paragraphs: ["Letisztult modern darabok, retró különlegességek és eredeti antik bútorok – mindegyiknek megvan a maga története és atmoszférája. Nincsenek utánzatok, csak valódi, karakteres darabok, amelyek mélységet, textúrát és érzelmet adnak a kompozícióidhoz."], galleries: [{ imageKey: "furniture", info: "Bútorainkat ingyenesen használhatod a stúdióban." }] }
    ]
  }
};

const artistImage = (directory, filename, alt) => ({ src: `/images/${directory}/${filename}`, alt });
const artistGallery = (directory, filenames, alt) => filenames.map((filename) => artistImage(directory, filename, alt));
const numbered = (directory, prefix, start, end, extension, alt) => artistGallery(directory, Array.from({ length: end - start + 1 }, (_, index) => `${prefix}-${String(start + index).padStart(2, "0")}.${extension}`), alt);

export const residentArtistImages = {
  photographers: {
    daniel: artistImage("photographers", "photographers-01.jpg", "Dániel Z. Aczél, photographer"),
    danielGallery: numbered("photographers", "photographers", 4, 12, "jpg", "Dániel Z. Aczél photography"),
    alexandra: artistImage("photographers", "photographers-13.jpg", "Alexandra Kulcsár-Horváth, photographer"),
    alexandraGallery: numbered("photographers", "photographers", 14, 22, "jpg", "Alexandra Kulcsár-Horváth photography")
  },
  stylists: {
    profile: artistImage("stylists", "stylists-01.jpg", "Szmilkó Lilla, stylist"),
    gallery: numbered("stylists", "stylists", 3, 8, "jpg", "Styling work by Szmilkó Lilla")
  },
  makeup: {
    profiles: [
      { image: artistImage("makeup", "makeup-09.png", "Csenge Katica Denes, hair and make-up artist"), gallery: artistGallery("makeup", ["makeup-10.jpg", "makeup-11.jpg", "makeup-12.png", "makeup-13.jpg", "makeup-14.jpg", "makeup-15.jpeg"], "Make-up work by Csenge Katica Denes") },
      { image: artistImage("makeup", "makeup-16.jpg", "Noémi Holczimmer, make-up artist"), gallery: artistGallery("makeup", ["makeup-17.jpeg", "makeup-18.jpeg", "makeup-19.jpeg", "makeup-20.jpg", "makeup-21.jpeg", "makeup-22.jpg"], "Make-up work by Noémi Holczimmer") },
      {
        image: { ...artistImage("makeup", "gemesi-eszter.jpg", "Gémesi Eszter"), width: 828, height: 1379 },
        gallery: numbered("makeup", "gemesi-eszter", 1, 6, "jpg", "Make-up work by Gémesi Eszter")
      }
    ]
  }
};

const photographerPackagesEn = [
  { title: "Small Studio Photoshoot", titleLines: ["Small", "Studio Photoshoot"], description: "Pick this package if you want some new profile pictures, CV pictures, or just want to try out a simple studio shoot.", price: "39.000. HUF", features: ["studio rent included", "6 magazine-quality photographs", "single outfit", "single studio setting", "single model"] },
  { title: "Standard Studio Photoshoot", titleLines: ["Standard", "Studio Photoshoot"], description: "Perfect for a studio shoot with multiple outfits or styles. Also a good solution for couples or friends.", price: "59.000. HUF", features: ["studio rent included", "15 magazine-quality photographs", "up to 3 outfits", "up to 3 studio settings", "1–2 models"] },
  { title: "All-inclusive Studio Photoshoot", titleLines: ["All-inclusive", "Studio Photoshoot"], description: "If you want a strong set of images that goes beyond the usual, this offer is for you. We can create complicated sets, use special lighting, and photograph groups—whatever you can imagine.", price: "79.000. HUF", features: ["studio rent included", "21 magazine-quality photographs", "up to 3 outfits", "up to 3 studio settings", "from a single model to groups"] }
];
const photographerPackagesHu = [
  { title: "Kis fotózás csomag", titleLines: ["Kis fotózás", "csomag"], description: "Válaszd ezt a csomagot, ha új profilképet, önéletrajzot szeretnél, vagy csak egy egyszerű stúdiófotózást szeretnél kipróbálni.", price: "39 000 Ft", features: ["stúdióbérleti díjat tartalmazza", "6 magazin minőségű fénykép", "1 outfit", "1 stúdió beállítás", "1 modell"] },
  { title: "Standard Studiós Fotózás csomag", titleLines: ["Standard", "Studiós Fotózás csomag"], description: "Tökéletes stúdiós felvételekhez többféle öltözékkel vagy stílussal. Pároknak vagy barátoknak is jó megoldás.", price: "59.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "15 magazin minőségű fénykép", "legfeljebb 3 ruha", "akár 3 stúdióbeállítás", "1-2 modell"] },
  { title: "All-inclusive Studiós Fotózás csomag", titleLines: ["All-inclusive", "Studiós Fotózás csomag"], description: "Ha egy szép, a megszokotton túlmutató képsorozatra vágysz, ez az ajánlat neked szól. Bonyolult szettek, speciális világítás vagy csoportképek – bármit meg tudunk csinálni, amit csak el tudsz képzelni!", price: "79.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "21 magazin minőségű fénykép", "akár 3 ruha", "akár 3 stúdióbeállítás", "egyetlen modelltől csoportokig"] }
];
const photographerPackagesDe = [
  { title: "Kleines Studio-Fotoshooting", titleLines: ["Kleines", "Studio-Fotoshooting"], description: "Wähle dieses Paket für neue Profil- oder Bewerbungsfotos oder wenn du ein einfaches Studio-Shooting ausprobieren möchtest.", price: "39.000 HUF", features: ["Studiomiete inbegriffen", "6 Fotos in Magazinqualität", "ein Outfit", "ein Studio-Setup", "ein Model"] },
  { title: "Standard-Studio-Fotoshooting", titleLines: ["Standard", "Studio-Fotoshooting"], description: "Perfekt für ein Studio-Shooting mit mehreren Outfits oder Stilen; auch eine gute Wahl für Paare oder Freund:innen.", price: "59.000 HUF", features: ["Studiomiete inbegriffen", "15 Fotos in Magazinqualität", "bis zu 3 Outfits", "bis zu 3 Studio-Setups", "1–2 Models"] },
  { title: "All-inclusive-Studio-Fotoshooting", titleLines: ["All-inclusive", "Studio-Fotoshooting"], description: "Wenn du eine starke Bildserie jenseits des Gewöhnlichen möchtest, ist dieses Angebot für dich. Komplexe Sets, besonderes Licht oder Gruppen – wir können umsetzen, was du dir vorstellst.", price: "79.000 HUF", features: ["Studiomiete inbegriffen", "21 Fotos in Magazinqualität", "bis zu 3 Outfits", "bis zu 3 Studio-Setups", "von einem Model bis zu Gruppen"] }
];
photographerPackagesDe.forEach((packageItem) => { packageItem.price = packageItem.price.replace(". HUF", " HUF"); });

export const residentArtistContent = {
  photographers: {
    en: {
      heroHeading: "resident photographers", heroCopy: "our photographers are available for booking", intro: ["Our talented resident photographers at aether art space are available for booking, each offering a unique creative style that transforms every photoshoot into an unforgettable experience.", "With a shared commitment to excellence and artistry, they work closely with clients to create images that resonate and leave a lasting impression. Book your session today and let our photographers bring your vision to life."],
      packages: photographerPackagesEn,
      profiles: [
        { name: "Dániel Z. Aczél", role: "photographer - studio owner", specialties: "portrait, glamour, boudoir, art nude, fitness", description: "Comfortably stuck between worlds; shooting in both digital and analogue, in studio and in nature, with natural and artificial light and both with amateur and professional models.", image: "daniel", gallery: "danielGallery", website: "www.aczel.pictures", websiteUrl: "https://www.aczel.pictures", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }], more: "more about Dániel", moreHref: "/photographer-daniel" },
        { name: "Alexandra Kulcsár-Horváth", role: "photographer", specialties: "wedding, portrait, lifestyle, business, pet", description: "She specialises in creating wedding photography, honest and natural portraits be it for business, dating or just for memories.", image: "alexandra", gallery: "alexandraGallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }], more: "more about Alexandra", moreHref: "/photographer-alexandra" }
      ],
      contactHeading: "For booking one of our artists, drop a message:"
    },
    de: {
      heroHeading: "unsere Fotograf:innen", heroCopy: "unsere Fotograf:innen können gebucht werden", intro: ["Unsere talentierten Fotograf:innen bei aether art space können gebucht werden und bringen jeweils einen eigenen kreativen Stil mit, der jedes Fotoshooting zu einem besonderen Erlebnis macht.", "Mit ihrem gemeinsamen Anspruch an Qualität und Kunst arbeiten sie eng mit Kund:innen zusammen, um Bilder zu schaffen, die nachwirken. Buche deine Session und lass unsere Fotograf:innen deine Vision zum Leben erwecken."], packages: photographerPackagesDe,
      profiles: [{ name: "Dániel Z. Aczél", role: "Fotograf – Studioinhaber", specialties: "Porträt, Glamour, Boudoir, künstlerischer Akt, Fitness", description: "Er arbeitet selbstverständlich zwischen Welten: digital und analog, im Studio und in der Natur, mit natürlichem und künstlichem Licht sowie mit Amateur- und Profi-Models.", image: "daniel", gallery: "danielGallery", website: "www.aczel.pictures", websiteUrl: "https://www.aczel.pictures", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }], more: "mehr über Dániel", moreHref: "/de/photographer-daniel" }, { name: "Alexandra Kulcsár-Horváth", role: "Fotografin", specialties: "Hochzeit, Porträt, Lifestyle, Business, Haustier", description: "Sie spezialisiert sich auf Hochzeitsfotografie sowie ehrliche, natürliche Porträts – für Business, Dating oder einfach als Erinnerung.", image: "alexandra", gallery: "alexandraGallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }], more: "mehr über Alexandra", moreHref: "/de/photographer-alexandra" }], contactHeading: "Um eine:n unserer Künstler:innen zu buchen, schreib uns:"
    },
    hu: {
      heroHeading: "rezidens fotósaink", heroCopy: "foglald le fotósainkat fotózásodhoz", intro: ["Az aether art space tehetséges fotósai lefoglalhatók fotózásra, és mindegyikük saját, egyedi stílussal járul hozzá, hogy minden fotózás felejthetetlen élmény legyen.", "Mindannyian a kiválóságra és művésziességre törekednek, és szorosan együttműködnek az ügyfelekkel, hogy olyan képeket alkossanak, amelyek maradandó benyomást keltenek. Foglalj időpontot, és engedd, hogy fotósaink életre keltsék az elképzeléseidet!"],
      packages: photographerPackagesHu,
      profiles: [
        { name: "Aczél Dániel Zoltán", role: "fotográfus - studió tulajdonos", specialties: "portré, glamour, boudoir, akt, fitness", description: "Kényelmesen evickélve a világok között; fényképez digitális és analóg kamerával, stúdióban és természetben, természetes és mesterséges fénnyel, valamint amatőr és professzionális modellekkel.", image: "daniel", gallery: "danielGallery", website: "www.aczel.pictures", websiteUrl: "https://www.aczel.pictures", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }], more: "bővebben Dánielről", moreHref: "/hu/photographer-daniel" },
        { name: "Kulcsár-Horváth Alexandra", role: "fotográfus", specialties: "esküvő, portré, lifestyle, üzleti, kisállat", description: "Szakterülete az esküvőfotózás, őszinte és természetes portrék készítése üzleti felhasználásra, párkereséshez, vagy emléknek.", image: "alexandra", gallery: "alexandraGallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }], more: "bővebben Alexandráról", moreHref: "/hu/photographer-alexandra" }
      ],
      contactHeading: "Foglalj fotózást rezidens fotósainkkal:"
    }
  },
  stylists: {
    en: {
      heroHeading: "styling and personal brand design", heroCopy: "work with our stylist and personal brand experts for your next photoshoot in our Budapest studio", intro: ["Add professional styling to your photoshoot for a more polished, cohesive and camera-ready result. From one fully styled look to multi-look concepts and full brand-focused styling, our stylist helps shape the outfits, mood and visual direction of the session. Styling can be used for portraits, model portfolios, personal branding, glamour, boudoir, creative editorial shoots, commercial campaigns, lookbooks and brand content. It can also be booked together with photography, makeup and hair in one place."],
      packages: [
        {"title": "One-time consultation", titleLines: ["One-time", "consultation"], hidePriceEyebrow: true, "description": "An online video call with our stylist to explore your ideas, preferences and goals. Our stylist creates a moodboard to guide the visual direction of your photoshoot.", "price": "10.000. HUF", "features": ["online video consultation", "personal interview with our stylist", "moodboard for your photoshoot"]},
        { title: "Standard Styling Package", titleLines: ["Standard", "Styling Package"], description: "For up to 3 styled looks during your photoshoot. Ideal if you want polished outfits selected specifically for the concept, with professional styling that makes the final images feel more intentional and complete.", price: "35.000. HUF", features: ["up to 3 styled looks", "outfit concept and direction", "clothing and accessory sourcing", "fitting and final styling on set"] },
        { title: "Personal Brand Design & Styling", description: "For clients who need a stronger, more strategic visual identity. Ideal for entrepreneurs, creatives, coaches, performers and personal brands who want images that feel consistent, intentional and aligned with their work.", price: "75.000. HUF", features: ["personal brand visual direction", "styling concept for the photoshoot", "outfit planning for multiple uses", "mood, color and image direction", "recommended for branding shoots and campaigns"] }
      ],
      profiles: [{ name: "Szmilkó Lilla", role: "stylist", specialties: "visual identity design and fashion advisory for you or your clients", image: "profile", gallery: "gallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/szmilkolilla" }] }],
      contactHeading: "For booking one of our artists, drop a message:"
    },
    de: {
      heroHeading: "Styling und Personal-Brand-Design", heroCopy: "arbeite bei deinem nächsten Shooting in unserem Budapester Studio mit unserer Stylistin und Personal-Brand-Expertin", intro: ["Ergänze dein Shooting um professionelles Styling für ein ausgearbeiteteres, stimmiges und kamerataugliches Ergebnis. Von einem komplett gestylten Look über Konzepte mit mehreren Looks bis zum umfassenden markenorientierten Styling hilft unsere Stylistin bei Outfit, Stimmung und visueller Richtung.", "Styling eignet sich für Porträts, Modelportfolios, Personal Branding, Glamour, Boudoir, kreative Editorial-Shootings, Kampagnen, Lookbooks und Markeninhalte. Es kann zusammen mit Fotografie, Make-up und Haarstyling an einem Ort gebucht werden."], packages: [
        {"title": "Einmalige Beratung", hidePriceEyebrow: true, "description": "In einem Online-Videogespräch bespricht unsere Stylistin deine Ideen, Wünsche und Ziele mit dir. Sie erstellt ein Moodboard als visuelle Orientierung für dein Shooting.", "price": "10.000. HUF", "features": ["Online-Videoberatung", "persönliches Gespräch mit unserer Stylistin", "Moodboard für dein Shooting"]},{ title: "Standard-Styling-Paket", description: "Bis zu 3 gestylte Looks für dein Shooting – ideal für ein sorgfältig zum Konzept ausgewähltes Outfit und ein bewusstes, vollständiges Endergebnis.", price: "35.000. HUF", features: ["bis zu 3 gestylte Looks", "Outfitkonzept und Richtung", "Beschaffung von Kleidung und Accessoires", "Anprobe und finales Styling am Set"] }, { title: "Personal-Brand-Design & Styling", description: "Für Kund:innen, die eine stärkere, strategischere visuelle Identität brauchen – ideal für Unternehmer:innen, Kreative, Coaches, Performer:innen und Personal Brands.", price: "75.000. HUF", features: ["visuelle Richtung für die Personal Brand", "Styling-Konzept für das Shooting", "Outfitplanung für mehrere Anwendungen", "Stimmungs-, Farb- und Bildrichtung", "empfohlen für Branding-Shootings und Kampagnen"] }], profiles: [{ name: "Szmilkó Lilla", role: "Stylistin", specialties: "visuelles Identitätsdesign und Modeberatung für dich oder deine Kund:innen", image: "profile", gallery: "gallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/szmilkolilla" }] }], contactHeading: "Um eine:n unserer Künstler:innen zu buchen, schreib uns:"
    },
    hu: {
      heroHeading: "styling és énmárka tervezés", heroCopy: "dolgozz stylistunkkal a következő fotózásodon Budapesti stúdiónkban", intro: ["Adj professzionális stylingot a fotózásodhoz a letisztultabb, egységesebb és kamera előtt is jobban működő végeredményért. Az egyetlen teljesen összeállított looktól a több outfites koncepciókon át a teljes énmárka-stylingig stylistunk segít kialakítani a fotózás öltözékeit, hangulatát és vizuális irányát.", "A styling kérhető portrékhoz, modell portfólióhoz, personal brandinghez, glamour, boudoir és kreatív editorial fotózásokhoz, kereskedelmi kampányokhoz, lookbookokhoz és márkatartalmakhoz is. A szolgáltatás fotózással, sminkkel és hajjal együtt, egy helyen is foglalható."],
      packages: [
        {"title": "Egyszeri konzultáció", hidePriceEyebrow: true, "description": "Online videóhívás, amelyen stylistunk megismeri az ötleteidet, az elképzeléseidet és a céljaidat. A beszélgetés alapján moodboardot készít, amely kijelöli a fotózás vizuális irányát.", "price": "10.000. HUF", "features": ["online videókonzultáció", "személyes beszélgetés stylistunkkal", "moodboard a fotózásodhoz"]},
        { title: "Standard Styling Csomag", description: "Akár 3 összeállított look a fotózásodra. Ideális, ha egy koncepcióhoz illeszkedő, átgondolt outfitet szeretnél, professzionális stylinggal, hogy a végeredmény tudatosabbnak és teljesebbnek hasson.", price: "35.000. HUF", features: ["akár 3 összeállított look", "outfit koncepció és irány", "ruhák és kiegészítők beszerzése", "próba és végső styling a fotózáson"] },
        { title: "Personal Brand Tervezés & Styling", description: "Azoknak, akiknek erősebb, stratégiaibb vizuális identitásra van szükségük. Ideális vállalkozóknak, kreatív szakembereknek, coachoknak, előadóknak és személyes márkáknak, akik következetes, tudatos és a munkájukhoz illeszkedő képeket szeretnének.", price: "75.000. HUF", features: ["énmárka vizuális irányának kialakítása", "styling koncepció a fotózáshoz", "outfit tervezés több felhasználási célra", "hangulat-, szín- és képi irány", "ajánlott branding fotózásokhoz és kampányokhoz"] }
      ],
      profiles: [{ name: "Szmilkó Lilla", role: "stylist", specialties: "vizuális identitás tervezés és stílustanácsadás neked, klienseidnek", image: "profile", gallery: "gallery", socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/szmilkolilla" }] }],
      contactHeading: "Foglalj fotózást rezidens alkotóinkkal:"
    }
  },
  makeup: {
    en: {
      heroHeading: "resident make-up artists and hair stylists", heroCopy: "our MUAs and hair stylists are available for booking", intro: ["Our skilled resident makeup artists at aether art space are available for hire, offering their expertise to both models and photographers renting the studio.", "Each artist brings a distinctive style, ensuring that every look is tailored to enhance the vision of the shoot, whether it's natural elegance or bold, creative expression. With an eye for detail and a commitment to flawless application, our makeup artists elevate any project, helping bring concepts to life with precision and artistry. Book today to add the perfect finishing touch to your next photoshoot."],
      profiles: [
        { name: "Csenge Katica Denes", role: "hair & make-up artist", specialties: "fashion, commercial, natural, skin like skin", imageIndex: 0, socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/katica_hmua" }] },
        { name: "Noémi Holczimmer", role: "make-up artist", specialties: "glamour, natural, alternative, extreme, themed", imageIndex: 1, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/nome_makeups" }] },
        { name: "Anna Máté", role: "make-up artist", specialties: "glamour, beauty, natural, everyday", imageIndex: 2, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/anna_mate_mua" }] }
      ],
      footerNote: "If you work with our make-up artists, you can use the studio for applying the makeup before your shoot.", contactHeading: "For booking one of our artists, drop a message:"
    },
    de: {
      heroHeading: "unsere Make-up-Artists und Haarstylist:innen", heroCopy: "unsere Make-up-Artists und Haarstylist:innen können gebucht werden", intro: ["Unsere erfahrenen Make-up-Artists bei aether art space können gebucht werden und bringen ihre Expertise sowohl für Models als auch für Fotograf:innen ein, die das Studio mieten.", "Jede:r Artist bringt einen eigenen Stil mit und entwickelt Looks, die die Vision des Shootings unterstreichen – von natürlicher Eleganz bis zu mutigem kreativem Ausdruck. Mit Blick fürs Detail und einem hohen Anspruch an ein makelloses Ergebnis geben unsere Make-up-Artists jedem Projekt den passenden letzten Schliff."], profiles: [{ name: "Csenge Katica Denes", role: "Haar- und Make-up-Artist", specialties: "Fashion, Commercial, natürlich, Haut wie Haut", imageIndex: 0, socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/katica_hmua" }] }, { name: "Noémi Holczimmer", role: "Make-up-Artist", specialties: "Glamour, natürlich, alternativ, extrem, thematisch", imageIndex: 1, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/nome_makeups" }] }, { name: "Anna Máté", role: "Make-up-Artist", specialties: "Glamour, Beauty, natürlich, Alltag", imageIndex: 2, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/anna_mate_mua" }] }], footerNote: "Wenn du mit unseren Make-up-Artists arbeitest, kannst du das Studio vor deinem Shooting kostenlos zum Schminken nutzen.", contactHeading: "Um eine:n unserer Künstler:innen zu buchen, schreib uns:"
    },
    hu: {
      heroHeading: "rezidens sminkesek és fodrászok", heroCopy: "foglald le sminkeseinket és hajszobrászainkat fotózásodhoz", intro: ["Az aether art space kiváló sminkesei és hajstylistjai a modellek és a stúdiót bérlő fotósok számára is elérhetőek.", "Minden sminkesünk egyedi stílust képvisel, és gondoskodik arról, hogy a fotózás megjelenése tökéletesen tükrözze az elképzelt koncepciót – legyen szó természetes eleganciáról vagy merész, kreatív kifejezésről. Precíz munkájukkal és figyelmükkel sminkeseink bármely projektet magasabb szintre emelnek, hogy az elképzelések tökéletesen megvalósuljanak. Foglalj időpontot, és tedd teljessé a következő fotózásod megjelenését!"],
      profiles: [
        { name: "Csenge Katica Denes", role: "haj-stylist és sminkes", specialties: "divat, reklám, természetes, skin like skin", imageIndex: 0, socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/katica_hmua" }] },
        { name: "Holczimmer Noémi", role: "sminkes", specialties: "glamour, természetes, alternatív, extrém, tematikus", imageIndex: 1, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/nome_makeups" }] },
        { name: "Máté Anna", role: "sminkes", specialties: "glamour, beauty, természetes, mindennapi", imageIndex: 2, socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/anna_mate_mua" }] }
      ],
      footerNote: "Ha sminkeseinkkel dolgozol, a sminkelésre ingyenesen használhatjátok a studiót a fotózásod előtt.", contactHeading: "Foglalj fotózást rezidens sminkeseinkkel:"
    }
  }
};
for (const language of ["en", "hu", "de"]) residentArtistContent.makeup[language].packages = makeupPricing[language];
residentArtistContent.stylists.de.packages.forEach((packageItem) => { packageItem.price = packageItem.price.replace(". HUF", " HUF"); });
for (const language of ["en", "hu", "de"]) {
  const profiles = residentArtistContent.makeup[language].profiles;
  const eszter = profiles.pop();
  eszter.name = "Gémesi Eszter";
  eszter.specialties = "";
  eszter.socials = [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/gemesieszter.makeup/" }];
  profiles.unshift(eszter);
  profiles.forEach((profile) => { delete profile.price; });
}

const modelImage = (filename, alt, objectPosition = "50% 50%") => ({ src: `/images/models/${filename}`, alt, width: 300, height: 524, objectPosition });
const wixLiveGalleryImage = (mediaUrl, width, height, alt, title = "", description = "") => ({
  src: `/wix-recovered/${mediaUrl}`,
  width,
  height,
  alt,
  ...(title ? { title } : {}),
  ...(description ? { description } : {})
});
const modelGallery = (filenames, alt, positions = []) => filenames.map((filename, index) => modelImage(filename, alt, positions[index] ?? "50% 50%"));

export const modelImages = {
  people: [
    modelGallery(["model-01.jpg", "model-01-02.jpg", "model-01-03.jpg", "model-01-04.jpg", "model-01-05.jpg", "model-01-06.jpg", "model-01-07.jpg"], "Grinnie model portfolio"),
    modelGallery(["model-02.jpg", "model-02-02.jpg", "model-02-03.jpg", "model-02-04.jpg", "model-02-05.jpg", "model-02-06.jpg"], "Wendy model portfolio", ["45% 30%", "50% 15%", "48% 39%", "44% 17%", "50% 19%", "51% 20%"]),
    [...modelGallery(["model-03.jpg", "model-03-02.jpg", "model-03-03.jpg", "model-03-04.jpg", "model-03-05.jpg", "model-03-06.jpg", "model-03-07.jpg"], "Orsolya model portfolio", ["56% 15%", "49% 21%", "45% 38%", "52% 46%", "57% 32%", "54% 13%", "62% 46%"]), wixLiveGalleryImage("94c0c9_d2fcc4ea01ae4323938a8ac3e6e4a725~mv2.jpeg", 1170, 720, "Orsolya model portfolio", "Orsolya - rezidens modell", "Foglalj fotózást Orsolyával kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól")],
    modelGallery(["model-04.jpg", "model-04-02.jpg", "model-04-03.jpg", "model-04-04.jpg", "model-04-05.jpg", "model-04-06.jpg", "model-04-07.jpg"], "Vuk model portfolio"),
    [...modelGallery(["model-05.jpg", "model-05-02.jpg", "model-05-03.jpg", "model-05-04.jpg", "model-05-05.jpg", "model-05-06.jpg", "model-05-07.jpg"], "Szeder model portfolio", ["48% 35%", "50% 18%", "44% 34%", "34% 46%", "57% 20%", "48% 36%", "53% 18%"]), wixLiveGalleryImage("94c0c9_331ded25215b40e198f64a2e08159f09~mv2.png", 1170, 1750, "Szeder model portfolio", "", "Foglalj fotózást Szederrel kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól")],
    [...modelGallery(["model-06.jpg", "model-06-02.jpg", "model-06-03.jpg", "model-06-04.jpg", "model-06-05.jpg", "model-06-06.jpg", "model-06-07.jpg"], "Nome model portfolio"), wixLiveGalleryImage("94c0c9_495d2e8b7cd5466287bdf883da62fdcd~mv2.jpeg", 2639, 3958, "Nome model portfolio", "", "Foglalj fotózást Nomével kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól"), wixLiveGalleryImage("94c0c9_9c6073a3b7d348c18694bc83400f44cb~mv2.jpeg", 600, 900, "Nome model portfolio", "", "Foglalj fotózást Nomével kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól"), wixLiveGalleryImage("94c0c9_3abc8bfe750643a5b4d02cffe2e8e46d~mv2.jpg", 2730, 4095, "Nome model portfolio", "", "Foglalj fotózást Nomével kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól"), wixLiveGalleryImage("94c0c9_3a516924468d403899b0708574baafd4~mv2.jpeg", 2448, 3264, "Nome model portfolio", "", "Foglalj fotózást Nomével kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól")],
    [...modelGallery(["model-07.jpg", "model-07-02.jpg", "model-07-03.jpg", "model-07-04.jpg", "model-07-05.jpg", "model-07-06.jpg", "model-07-07.jpg"], "Ezra model portfolio", ["52% 42%", "51% 15%", "45% 39%", "75% 32%", "49% 33%", "47% 29%", "26% 29%"]), wixLiveGalleryImage("94c0c9_9490cb385ab641bdaee2d59d9d2e4d3a~mv2.jpg", 683, 1024, "Ezra model portfolio", "", "Foglalj fotózást Ezrával kedvezményes áron.\n\nModelldíj: 15.000.Ft-tól")],
    [...modelGallery(["model-08.jpg", "model-08-02.jpg", "model-08-03.jpg", "model-08-04.jpg", "model-08-05.jpg", "model-08-06.jpg", "model-08-07.jpg"], "Luca model portfolio"), wixLiveGalleryImage("94c0c9_5349ad4d05ee411c9a96788431c68823~mv2.png", 1000, 1343, "Luca model portfolio"), wixLiveGalleryImage("94c0c9_cd1806dbb70940b4ae6b719c37bbb0a0~mv2.png", 1000, 1399, "Luca model portfolio")],
    modelGallery(["model-09.jpg", "model-09-02.jpg", "model-09-03.jpg", "model-09-04.jpg", "model-09-05.jpg", "model-09-06.jpg"], "Csuri model portfolio", ["40% 35%", "50% 50%", "50% 50%", "34% 19%", "50% 50%", "47% 15%"]),
    modelGallery(["viktoria-01.jpg", "viktoria-02.jpg", "viktoria-03.jpg", "viktoria-04.jpg", "viktoria-05.jpg", "viktoria-06.jpg", "viktoria-07.jpg"], "Viktória model portfolio", ["50% 42%", "50% 45%", "50% 35%", "50% 42%", "50% 35%", "50% 35%", "50% 35%"])
  ],
  animals: [
    modelImage("snake-01.jpg", "Lilith, Mexican black kingsnake", "50% 50%"),
    modelImage("snake-02.jpg", "Gülü, Texas white rat snake", "50% 50%"),
    modelImage("nati.jpg", "Nati, corn snake"),
    modelImage("vladimir.jpg", "Vladimir, corn snake")
  ],
  platform: modelImage("model-20.png", "Naebula creative platform", "50% 50%")
};

const modelProfilesEn = [
  { name: "Grinnie", imageIndex: 0, measurements: [["Height: 170cm / 5'7\"", "Size: S"], ["Eyes: Blue", "Hair: Black and green dreadlocks"], ["Bust: 87cm / 34\"", "Waist: 64cm / 25\"", "Hips: 82cm / 32\""], ["Shoe size: 37 (EU)"], ["Tattoos: A lot", "Piercings: A lot"]] },
  { name: "Wendy", imageIndex: 1, measurements: [["Height: 160cm / 5'3\"", "Dress size: XS-S"], ["Eyes: Brown", "Hair: Black"], ["Bust: 68cm / 26\"", "Waist: 37cm / 14\"", "Hips: 76cm / 30\""], ["Shoe size: 37 (EU) / 6.5 (US)"], ["Tattoos: A lot", "Piercings: A lot"]] },
  { name: "Orsolya", imageIndex: 2, measurements: [["Height: 158cm / 5'2\"", "Dress size: XS"], ["Eyes: Brown", "Hair: Red"], ["Bust: 83cm / 32\"", "Waist: 59cm / 23\"", "Hips: 83cm / 32\""], ["Shoe size: 36 (EU) / 5.5 (US)"], ["Tattoos: None", "Piercings: None"]] },
  { name: "Vuk", imageIndex: 3, measurements: [["Height: 160cm / 5'3\"", "Dress size: XS"], ["Eyes: Brown", "Hair: Red"], ["Bust: 79cm / 31\"", "Waist: 61cm / 24\"", "Hips: 78cm / 31\""], ["Shoe size: 38 (EU) / 5.5 (US)"], ["Tattoos: Back, thighs, collarbone", "Piercings: Belly button"]] },
  { name: "Szeder", imageIndex: 4, measurements: [["Height: 161cm / 5'3\"", "Dress size: S"], ["Eyes: Grey-Blue", "Hair: Blonde"], ["Bust: 76cm / 30\"", "Waist: 64cm / 24\"", "Hips: 80cm / 31\""], ["Shoe size: 37 (EU) / 6.5 (US)"], ["Tattoos: 1", "Piercings: 2 on face "]] },
  { name: "Nome", imageIndex: 5, measurements: [["Height: 168cm / 5'5\"", "Dress size: S"], ["Eyes: Grey", "Hair: Black"], ["Bust: 105cm / 41\"", "Waist: 81cm / 32\"", "Hips: 108 / 42\""], ["Shoe size: 37 (EU) / 6.5 (US)"], ["Tattoos: 12 small tattoos", "Piercings: on nipples and ears"]] },
  { name: "Ezra", imageIndex: 6, measurements: [["Height: 164cm / 5'4\"", "Dress size: XS-S"], ["Eyes: Dark brown", "Hair: Black"], ["Bust: 78cm / 30\"", "Waist: 65cm / 25\"", "Hips: 78 / 30\""], ["Shoe size: 38 (EU) / 7.5 (US)"], ["Tattoos: 14 all over", "Piercings: 3 on face, 1 on ear"]] },
  { name: "Luca", imageIndex: 7, measurements: [["Height: 175cm / 5'9\"", "Dress size: S-M"], ["Eyes: Green", "Hair: Platinum Blonde"], ["Bust: 86cm / 34\"", "Waist: 67cm / 26\"", "Hips: 92 / 36\""], ["Shoe size: 39,5 (EU) / 8 (US)"], ["Tattoos: 2 small linework", "Piercings: ear stretchers and rings"]] },
  { name: "Csuri", imageIndex: 8, measurements: [["Height: 170cm / 5'7\"", "Dress size: S"], ["Eyes: Green", "Hair: Blonde, light blue"], ["Bust: 78cm / 31\"", "Waist: 67cm / 26\"", "Hips: 90cm / 35.5\""], ["Shoe size: 38 (EU) / 7.5 (US)"], ["Tattoos: 2 small ones", "Piercings: In nose"]] },
  { name: "Viktória", imageIndex: 9, measurements: [["Height: 168cm / 5'6\"", "Dress size: XS"], ["Eyes: Green", "Hair: Black"], ["Bust: 85cm / 33.5\"", "Waist: 61cm / 24\"", "Hips: 88cm / 34.5\""], ["Shoe size: 39 (EU) / 8.5 (US)"], ["Tattoos: A lot"]] }
];

const modelProfilesHu = [
  { name: "Grinnie", imageIndex: 0, measurements: [["Magasság: 170 cm / 5'7\"", "Ruhaméret: S"], ["Szemszín: kék", "Hajszín: fekete és zöld raszta"], ["Mellbőség: 87 cm / 34\"", "Derék: 64 cm / 25\"", "Csípő: 82 cm / 32\""], ["Cipőméret: 37 (EU)"], ["Tetoválások: sok", "Piercingek: sok"]] },
  { name: "Wendy", imageIndex: 1, measurements: [["Magasság: 160 cm / 5'3\"", "Ruhaméret: XS–S"], ["Szemszín: barna", "Hajszín: fekete"], ["Mellbőség: 68 cm / 26\"", "Derék: 37 cm / 14\"", "Csípő: 76 cm / 30\""], ["Cipőméret: 37 (EU) / 6,5 (US)"], ["Tetoválás: sok", "Piercingek: sok"]] },
  { name: "Orsolya", imageIndex: 2, measurements: [["Magasság: 158 cm / 5'2\"", "Ruhaméret: XS"], ["Szemszín: barna", "Hajszín: vörös"], ["Mellbőség: 83 cm / 32\"", "Derék: 59 cm / 23\"", "Csípő: 83 cm / 32\""], ["Cipőméret: 36 (EU) / 5,5 (US)"], ["Tetoválások: nincs", "Piercingek: nincs"]] },
  { name: "Vuk", imageIndex: 3, measurements: [["Magasság: 160 cm / 5'3\"", "Ruhaméret: XS"], ["Szemszín: barna", "Hajszín: vörös"], ["Mellbőség: 79 cm / 31\"", "Derék: 61 cm / 24\"", "Csípő: 78 cm / 31\""], ["Cipőméret: 38 (EU) / 5,5 (US)"], ["Tetoválások: hát, combok, kulcscsont", "Piercingek: köldök"]] },
  { name: "Szeder", imageIndex: 4, measurements: [["Magasság: 161 cm / 5'3\"", "Ruhaméret: S"], ["Szemszín: szürkéskék", "Hajszín: szőke"], ["Mellbőség: 76 cm / 30\"", "Derék: 64 cm / 24\"", "Csípő: 80 cm / 31\""], ["Cipőméret: 37 (EU) / 6,5 (US)"], ["Tetoválások: 1", "Piercingek: 2 az arcon"]] },
  { name: "Nome", imageIndex: 5, measurements: [["Magasság: 168 cm / 5'5\"", "Ruhamérete: S"], ["Szemszín: Szürke", "Hajszín: fekete"], ["Mellbőség: 105 cm / 41\"", "Derék: 81 cm / 32\"", "Csípő: 108/42\""], ["Cipőméret: 37 (EU) / 6,5 (USA)"], ["Tetoválások: 12 kis tetoválás", "Piercingek: mellbimbón és fülekben"]] },
  { name: "Ezra", imageIndex: 6, measurements: [["Magasság: 164cm / 5'4\"", "Ruhaméret: XS-S"], ["Szemszín: Sötétbarna", "Hajszín: Fekete"], ["Mellbőség: 78cm / 30\"", "Derék: 65cm / 25\"", "Csípő: 78 / 30\""], ["Cipőméret: 38 (EU) / 7.5 (US)"], ["Tetoválások: 14", "Piercingek: 3 arcon, 1 fülben"]] },
  { name: "Luca", imageIndex: 7, measurements: [["Magasság: 175cm / 5'9\"", "Ruhaméret: S-M"], ["Szemszín: Zöld", "Hajszín: Platinaszőke"], ["Mellbőség: 86cm / 34\"", "Derék: 67cm / 26\"", "Csípő: 92 / 36\""], ["Cipőméret: 39,5 (EU) / 8 (US)"], ["Tetoválások: 2 kicsi linework", "Piercingek: fültágító és fülbevalók"]] },
  { name: "Csuri", imageIndex: 8, measurements: [["Magasság: 170 cm / 5'7\"", "Ruhaméret: S"], ["Szemszín: zöld", "Hajszín: szőke / világoskék"], ["Mellbőség: 78 cm / 31\"", "Derék: 67 cm / 26\"", "Csípő: 90 cm / 35,5\""], ["Cipőméret: 38 (EU) / 7,5 (US)"], ["Tetoválások: 2 kicsi", "Piercing: 1 db – a bal orrcimpán"]] },
  { name: "Viktória", imageIndex: 9, measurements: [["Magasság: 168 cm / 5'6\"", "Ruhaméret: XS"], ["Szemszín: zöld", "Hajszín: fekete"], ["Mellbőség: 85 cm / 33,5\"", "Derék: 61 cm / 24\"", "Csípő: 88 cm / 34,5\""], ["Cipőméret: 39 (EU) / 8,5 (US)"], ["Tetoválások: sok"]] }
];
const modelProfilesEnWithContact = modelProfilesEn.map((profile) => ({ ...profile, contact: `Want to shoot with ${profile.name}?` }));
const modelContactsHu = ["Szeretnél Grinnievel dolgozni?", "Szeretnél Wendyvel dolgozni?", "Szeretnél Orsolyával dolgozni?", "Szeretnél Vukkal dolgozni?", "Szeretnél Szederrel dolgozni?", "Szeretnél Noméval dolgozni?", "Szeretnél Ezrával dolgozni?", "Szeretnél Lucával dolgozni?", "Szeretnél Csurival dolgozni?", "Szeretnél Viktóriával dolgozni?"];
const modelProfilesHuWithContact = modelProfilesHu.map((profile, index) => ({ ...profile, contact: modelContactsHu[index] }));
const localizeModelMeasurementDe = (line) => String(line)
  .replace(/^Height:/, "Größe:").replace(/^Size:/, "Konfektionsgröße:").replace(/^Dress size:/, "Konfektionsgröße:")
  .replace(/^Eyes:/, "Augen:").replace(/^Hair:/, "Haare:").replace(/^Bust:/, "Brustumfang:").replace(/^Waist:/, "Taille:").replace(/^Hips:/, "Hüfte:").replace(/^Shoe size:/, "Schuhgröße:").replace(/^Tattoos:/, "Tattoos:").replace(/^Piercings:/, "Piercings:")
  .replace(/Black and green dreadlocks/g, "schwarze und grüne Dreadlocks").replace(/Platinum Blonde/g, "platinblond").replace(/Blonde, light blue/g, "blond, hellblau")
  .replace(/Dark brown/g, "dunkelbraun").replace(/Grey-Blue/g, "graublau").replace(/Blue/g, "blau").replace(/Brown/g, "braun").replace(/Green/g, "grün").replace(/Grey/g, "grau").replace(/Red/g, "rot").replace(/Blonde/g, "blond").replace(/Black/g, "schwarz")
  .replace(/A lot/g, "viele").replace(/None/g, "keine").replace(/Back, thighs, collarbone/g, "Rücken, Oberschenkel, Schlüsselbein").replace(/Belly button/g, "Bauchnabel").replace(/small tattoos/g, "kleine Tattoos").replace(/on nipples and ears/g, "an Brustwarzen und Ohren").replace(/all over/g, "am ganzen Körper").replace(/on face, 1 on ear/g, "im Gesicht, 1 am Ohr").replace(/small linework/g, "kleine Linework-Tattoos").replace(/ear stretchers and rings/g, "Ohrdehner und Ringe").replace(/2 on face/g, "2 im Gesicht").replace(/In nose/g, "in der Nase");
const modelProfilesDeWithContact = modelProfilesEn.map((profile) => ({
  ...profile,
  measurements: profile.measurements.map((group) => group.map(localizeModelMeasurementDe)),
  contact: `Möchtest du mit ${profile.name} arbeiten?`
}));

const modelPricing = {
  en: { heading: "model packages", cards: [{ title: "portrait – fashion", description: "Hire one of our models for your portrait, fashion or other fully clothed personal or commercial projects.", price: "From 15.000 HUF" }, { title: "glamour – boudoir", description: "Work with one of our professional models for your more sensual shoot like glamour or boudoir.", price: "From 20.000 HUF" }, { title: "nude – other", description: "Create complex photos, nude art imagery or other custom projects with our models.", price: "get a quote" }], disclaimer: "Not all models are available for nude shoots. Please ask about availability when booking." },
  de: { heading: "Model-Pakete", cards: [{ title: "Porträt – Fashion", description: "Buche eines unserer Models für Porträt-, Fashion- oder andere vollständig bekleidete private oder kommerzielle Shootings.", price: "Ab 15.000 HUF" }, { title: "Glamour – Boudoir", description: "Arbeite mit einem unserer professionellen Models bei sinnlicheren Shootings wie Glamour oder Boudoir.", price: "Ab 20.000 HUF" }, { title: "Akt – Sonstiges", description: "Setze komplexe Fotokonzepte, Aktkunst oder andere individuelle Projekte mit unseren Models um.", price: "Angebot anfragen" }], disclaimer: "Nicht alle Models stehen für Aktaufnahmen zur Verfügung. Bitte frag bei der Buchung nach der Verfügbarkeit." },
  hu: { heading: "modell csomagok", cards: [{ title: "portré – fashion", description: "Foglalj modellt portré-, divat- vagy más, teljesen felöltözött személyes vagy üzleti fotózáshoz.", price: "15 000 Ft-tól" }, { title: "glamour – boudoir", description: "Dolgozz profi modelljeinkkel érzékibb, például glamour- vagy boudoir-fotózáson.", price: "20 000 Ft-tól" }, { title: "akt – egyéb", description: "Valósíts meg összetett fotós, aktművészeti vagy egyedi projekteket modelljeinkkel.", price: "Kérj árajánlatot" }], disclaimer: "Nem minden modell vállal aktfotózást. Foglaláskor érdeklődj az elérhetőségről." }
};

const animalPricing = {
  en: { heading: "snake photoshoot prices", cards: [{ title: "One snake", description: "Includes one snake in your session", price: "22.000 HUF / session" }, { title: "Each additional snake", description: "More snakes!!!", price: "+7.000 HUF / session" }] },
  de: { heading: "Preise für Schlangen-Fotoshootings", cards: [{ title: "1 Schlange", description: "Eine Schlange pro Fotoshooting", price: "22.000 HUF / Shooting" }, { title: "Jede weitere Schlange", description: "Zusätzliche Schlange beim selben Shooting", price: "+7.000 HUF / Shooting" }] },
  hu: { heading: "Kígyós fotózás díjai", cards: [{ title: "1 kígyó", description: "Egy kígyó egy fotózásra", price: "22 000 Ft / fotózás" }, { title: "További kígyók", description: "Ugyanarra a fotózásra", price: "+7 000 Ft / fotózás" }] }
};

export const modelsContent = {
  en: {
    heroHeading: "trusted models", heroCopy: "a list of reliable and professional photo models you can shoot in our Budapest studio for a fixed price",
    intro: ["At aether art space, if you’re looking for a model for your photoshoot, we’ve got you covered with a selection of trusted, professional models we’ve already enjoyed working with. These experienced models know how to bring out the best in any shoot, whether it’s fashion, portraits, or creative projects.", "If you book the model and the studio together, you’ll get an even better price—since we’re not an agency, there’s no added margin on booking our models. It’s all about making your creative process smoother and more affordable."],
    feeTitle: "basic model fee", feePrice: "15.000. HUF / hour", contactLabel: "Contact us", measurementsTitle: "Measurements", contactPrefix: "Want to shoot with", contactSuffix: "?",
    people: modelProfilesEnWithContact, pricing: modelPricing.en,
    animalHeading: "our non-human models", animalIntro: ["If you book a pet and the studio together, you’ll get an even better price!", "Since we’re not an agency, there’s no added margin on booking these pets. It’s all about making your creative process smoother and more affordable."],
    animalPricing: animalPricing.en, animals: [
      { name: "Lilith", description: "Mexican black kingsnake", measurementsTitle: "Measurements", measurements: [["length: 120 cm"], ["legs: 0"]], contactPrefix: "Want to shoot with Lilith", contactSuffix: "?" },
      { name: "Gülü", description: "Texas white rat snake", measurementsTitle: "Measurements", measurements: [["length: 120 cm"], ["legs: 0"]], contactPrefix: "Want to shoot with Gülü", contactSuffix: "?" },
      { name: "Nati", description: "Corn snake", measurementsTitle: "Measurements", measurements: [["length: 110 cm"]], contactPrefix: "Want to shoot with Nati", contactSuffix: "?" },
      { name: "Vladimir", description: "Corn snake", measurementsTitle: "Measurements", measurements: [["length: 100 cm"]], contactPrefix: "Want to shoot with Vladimir", contactSuffix: "?" }
    ],
    platform: { heading: "Still looking for a model?", subheading: "Try our free platform for finding models / photographers and creatives!", paragraphs: ["We are building a free online platform where you can easily find your next creative partner for your shoot. TFP or paid work, beginners or pros.", "Browse creatives around you or create a project and wait for them to join.", "Try it out for free!"], cta: "go to naebula.app" }
  },
  de: {
    heroHeading: "zuverlässige Models", heroCopy: "eine Auswahl zuverlässiger professioneller Fotomodelle, mit denen du in unserem Budapester Studio zu einem Festpreis arbeiten kannst", intro: ["Wenn du für dein Fotoshooting ein Model suchst, findest du bei aether art space eine Auswahl zuverlässiger professioneller Models, mit denen wir bereits gern gearbeitet haben. Diese erfahrenen Models wissen, wie sie das Beste aus Fashion-, Porträt- und Kreativshootings herausholen.", "Wenn du Model und Studio zusammen buchst, erhältst du einen noch besseren Preis. Da wir keine Agentur sind, gibt es keinen zusätzlichen Aufschlag für die Buchung unserer Models. So wird dein kreativer Prozess einfacher und erschwinglicher."], feeTitle: "Grundhonorar für Models", feePrice: "15.000 HUF / Stunde", contactLabel: "Kontakt", measurementsTitle: "Maße", contactPrefix: "Möchtest du mit", contactSuffix: "arbeiten?", people: modelProfilesDeWithContact, animalHeading: "unsere nichtmenschlichen Models", animalIntro: ["Wenn du ein Tier und das Studio zusammen buchst, erhältst du einen noch besseren Preis.", "Da wir keine Agentur sind, gibt es keinen zusätzlichen Aufschlag für die Buchung dieser Tiere. So wird dein kreativer Prozess einfacher und erschwinglicher."], animalPricing: animalPricing.de, animals: [{ name: "Lilith", description: "eine mexikanische schwarze Königsnatter", measurementsTitle: "Maße", measurements: [["Länge: 120 cm"], ["Beine: 0"]], contactPrefix: "Möchtest du mit Lilith arbeiten", contactSuffix: "?" }, { name: "Gülü", description: "eine texanische weiße Rattennatter", measurementsTitle: "Maße", measurements: [["Länge: 120 cm"], ["Beine: 0"]], contactPrefix: "Möchtest du mit Gülü arbeiten", contactSuffix: "?" }, { name: "Nati", description: "eine Kornnatter", measurementsTitle: "Maße", measurements: [["Länge: 110 cm"]], contactPrefix: "Möchtest du mit Nati arbeiten", contactSuffix: "?" }, { name: "Vladimir", description: "eine Kornnatter", measurementsTitle: "Maße", measurements: [["Länge: 100 cm"]], contactPrefix: "Möchtest du mit Vladimir arbeiten", contactSuffix: "?" }], platform: { heading: "Suchst du noch ein Model?", subheading: "Teste unsere kostenlose Plattform, um Models, Fotograf:innen und Kreative zu finden.", paragraphs: ["Wir bauen eine kostenlose Online-Plattform, auf der du unkompliziert deine nächsten kreativen Partner:innen für ein Shooting findest – TFP oder bezahlt, Anfänger:innen oder Profis.", "Entdecke Kreative in deiner Nähe oder erstelle ein Projekt und warte, bis sie mitmachen.", "Teste sie kostenlos!"], cta: "zu naebula.app" }
  },
  hu: {
    heroHeading: "kedvenc modelleink", heroCopy: "megbízható és professzionális fotómodelleink, akikkel budapesti stúdiónkban fix áron alkothatsz",
    intro: ["Az aether art space-ben, ha modellt keresel a fotózásodhoz, megbízható és profi modellek közül választhatsz, akikkel mi is szívesen dolgozunk együtt. Tapasztalt modelljeink pontosan tudják, hogyan hozzák ki a legtöbbet egy fotózásból, legyen szó divatfotókról, portrékról vagy kreatív projektekről.", "Ha együtt foglalod le a modellt és a stúdiót, kedvezőbb árat kapsz – mivel nem vagyunk ügynökség, nincs a foglaláson extra költség. Célunk, hogy a kreatív folyamatod gördülékenyebb és megfizethetőbb legyen."],
    feeTitle: "alap modell-díj", feePrice: "15.000 HUF / óra", contactLabel: "Kapcsolat", measurementsTitle: "Méretek", contactPrefix: "Szeretnél", contactSuffix: "-vel dolgozni?",
    people: modelProfilesHuWithContact, pricing: modelPricing.hu,
    animalHeading: "állat modelleink", animalIntro: ["Ha együtt foglalsz egy állatot és a stúdiót, még jobb árat kapsz – mivel nem vagyunk ügynökség, ezeknek a kisállatoknak a lefoglalása nem jár plusz költséggel. Célunk az, hogy kreatív folyamatod gördülékenyebbé és megfizethetővé tegyük."],
    animalPricing: animalPricing.hu, animals: [
      { name: "Lilith", description: "mexikói fekete királysikló", measurementsTitle: "Méretek", measurements: [["hossz: 120 cm"], ["lábak: 0"]], contactPrefix: "Szeretnél Lilithtel dolgozni", contactSuffix: "?" },
      { name: "Gülü", description: "texasi fehér patkánysikló", measurementsTitle: "Méretek", measurements: [["hossz: 120 cm"], ["lábak: 0"]], contactPrefix: "Szeretnél Gülüvel dolgozni", contactSuffix: "?" },
      { name: "Nati", description: "gabonasikló", measurementsTitle: "Méretek", measurements: [["hossz: 110 cm"]], contactPrefix: "Szeretnél Natival dolgozni", contactSuffix: "?" },
      { name: "Vladimir", description: "gabonasikló", measurementsTitle: "Méretek", measurements: [["hossz: 100 cm"]], contactPrefix: "Szeretnél Vladimirral dolgozni", contactSuffix: "?" }
    ],
    platform: { heading: "Még mindig modellt keresel?", subheading: "Próbáld ki ingyenes platformunkat, ahol modelleket, fotósokat és további kreatívokat találhatsz!", paragraphs: ["Egy ingyenes online platformot építünk, ahol könnyedén megtalálhatod a következő kreatív partneredet a fotózásodhoz. TFP vagy fizetett munka, kezdőknek és profiknak egyaránt.", "Böngéssz a környékeden lévő kreatívok között, vagy hozz létre egy projektet, és várd meg, amíg csatlakoznak.", "Próbáld ki ingyen!"], cta: "tovább a naebula.app-ra" }
  }
};
modelsContent.de.pricing = modelPricing.de;

export const packagesContent = {
  en: {
    heroHeading: "all packages and services", heroCopy: "photoshoots, styling, make up and combined packages",
    intro: ["Choose the photoshoot package that fits your needs, and add makeup, hair or styling if you want — all with one booking, in one place.", "The studio, professional lighting, photoshoot, retouching and creative team work together to create a polished, cohesive result that works well on camera. Ideal for portraits, model portfolios, personal branding, glamour, boudoir and creative photoshoots."],
    packages: [
      { title: "Small Studio Photoshoot", description: "Pick this package if you want some new profile pictures, CV pictures or just want to try out a simple studio shoot.", price: "39.000. HUF", features: ["studio rent included", "6 magazine quality photographs", "single outfit", "single studio setting", "single model"] },
      { title: "Standard Photoshoot", description: "Perfect for a studio shoot with multiple outfits or styles. Also a good solution for couples or friends.", price: "59.000. HUF", features: ["studio rent included", "15 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "1-2 models"] },
      { title: "All-inclusive Photoshoot", description: "If you want a nice set of perfect pictures that are beyond the usual, this offer is for you. Including complicated sets, special lighting or group photos - we can do anything you can imagine!", price: "79.000. HUF", features: ["studio rent included", "21 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "from a single model to groups"] }
    ],
    upgradesHeading: "upgrade your shoot", upgradesIntro: "Add professional makeup, hair and styling to your photoshoot in Budapest for a more polished, cohesive result. Our makeup artist and stylist can help you prepare camera-ready looks, plan outfits and create a stronger visual direction for portraits, model portfolios, branding sessions, glamour, boudoir and editorial-style shoots.",
    upgrades: [
      { title: "Add Make up & Hair", description: "Professional make-up and hair that is camera-ready and tailored to your look.", priceLabel: "Starting from", price: creativePrice("makeup", "en"), cta: "all make up packages", href: "/make-up-artists" },
      { title: "Add Styling", description: "Professional styling, outfit direction and sourcing for a stronger vision and a cohesive look that fits your concept.", priceLabel: "starting from", price: creativePrice("styling", "en"), cta: "all styling packages", href: "/stylists" },
      { title: "Complete Creative Team", description: "Make-up, hair and styling together. The perfect choice for a complete transformation or a high end concept.", priceLabel: "starting from", price: creativePrice("team", "en"), cta: "ask for an offer", href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }
    ],
    contactHeading: "For booking one of our artists, drop a message:", contactSubject: "combined shoot inquiry"
  },
  de: {
    heroHeading: "alle Pakete und Leistungen", heroCopy: "Fotoshootings, Styling, Make-up und Kombipakete", intro: ["Wähle das Fotoshooting-Paket, das zu dir passt, und ergänze bei Bedarf Make-up, Haare oder Styling – alles in einer Buchung und an einem Ort.", "Studio, professionelles Licht, Shooting, Retusche und Kreativteam arbeiten zusammen für ein stimmiges, hochwertiges Ergebnis vor der Kamera. Ideal für Porträts, Modelportfolios, Personal Branding, Glamour, Boudoir und kreative Shootings."], packages: [{ title: "Kleines Studio-Fotoshooting", description: "Wähle dieses Paket für neue Profil- oder Bewerbungsfotos oder als unkomplizierten Einstieg ins Studio.", price: "39.000 HUF", features: ["Studio-Miete inklusive", "6 magazinreife Fotos", "ein Outfit", "ein Set", "ein Model"] }, { title: "Standard-Fotoshooting", description: "Perfekt für mehrere Outfits oder Stile – auch für Paare oder Freund:innen.", price: "59.000 HUF", features: ["Studio-Miete inklusive", "15 magazinreife Fotos", "bis zu 3 Outfits", "bis zu 3 Sets", "1–2 Models"] }, { title: "All-inclusive-Fotoshooting", description: "Für eine außergewöhnliche Bildserie mit komplexen Sets, besonderem Licht oder Gruppenaufnahmen.", price: "79.000 HUF", features: ["Studio-Miete inklusive", "21 magazinreife Fotos", "bis zu 3 Outfits", "bis zu 3 Sets", "ein Model bis zur Gruppe"] }], upgradesHeading: "dein Shooting erweitern", upgradesIntro: "Ergänze dein Fotoshooting in Budapest um professionelles Make-up, Haarstyling und Styling. Unser Make-up- und Hair-Team sowie unsere Stylist:innen helfen dir bei kameratauglichen Looks und der Outfitplanung.", upgrades: [{ title: "Make-up & Haare hinzufügen", description: "Professionelles, kamerataugliches Make-up und Haarstyling, abgestimmt auf deinen Look.", priceLabel: "ab", price: creativePrice("makeup", "de"), cta: "alle Make-up-Pakete", href: "/de/make-up-artists" }, { title: "Styling hinzufügen", description: "Professionelles Styling, Outfitkonzept und Beschaffung für einen stimmigen Look passend zu deinem Konzept.", priceLabel: "ab", price: creativePrice("styling", "de"), cta: "alle Styling-Pakete", href: "/de/stylists" }, { title: "Komplettes Kreativteam", description: "Make-up, Haare und Styling zusammen – ideal für eine vollständige Verwandlung oder ein hochwertiges Konzept.", priceLabel: "ab", price: creativePrice("team", "de"), cta: "Angebot anfragen", href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }], contactHeading: "Um unser Kreativteam zu buchen, schreib uns:", contactSubject: "combined shoot inquiry"
  },
  hu: {
    heroHeading: "fotózás és kombinált csomagjaink", heroCopy: "foglald le kreatív csapatunkat fotózásodhoz",
    intro: ["Válaszd ki a számodra megfelelő fotózási csomagot, és igény szerint kérj hozzá sminket, hajat vagy stylingot is — mindezt egy foglalással, egy helyen.", "A stúdió, a professzionális világítás, a fotózás, az utómunka és a kreatív csapat összehangoltan dolgozik azon, hogy a végeredmény egységes, átgondolt és kamera előtt is működőképes legyen. Ideális portrékhoz, modell portfólióhoz, personal brandinghez, glamour, boudoir és kreatív fotózásokhoz."],
    packages: [
      { title: "Kis Fotózás csomag", description: "Válaszd ezt a csomagot, ha új profilképet vagy önéletrajzfotót szeretnél, vagy csak egy egyszerű stúdiófotózást szeretnél kipróbálni.", price: "39.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "6 magazin minőségű fénykép", "1 outfit", "1 stúdió beállítás", "1 modell"] },
      { title: "Standard Fotózás csomag", description: "Tökéletes stúdiós felvételekhez többféle öltözékkel vagy stílussal. Pároknak vagy barátoknak is jó megoldás.", price: "59.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "15 magazin minőségű fénykép", "legfeljebb 3 ruha", "akár 3 stúdióbeállítás", "1-2 modell"] },
      { title: "All-inclusive Fotózás csomag", description: "Ha egy szép, a megszokotton túlmutató képsorozatra vágysz, ez az ajánlat neked szól. Bonyolult szettek, speciális világítás vagy csoportképek – bármit meg tudunk csinálni, amit csak el tudsz képzelni!", price: "79.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "21 magazin minőségű fénykép", "akár 3 ruha", "akár 3 stúdióbeállítás", "egyetlen modelltől csoportokig"] }
    ],
    upgradesHeading: "kiegészítő szolgáltatások", upgradesIntro: "A fotózási csomagok mellé profi sminket, frizurát és stylingot is kérhetsz, hogy a végeredmény egységesebb, kidolgozottabb és kamera előtt is működőképes legyen. Sminkesünk és stylistunk segít a megjelenés kialakításában, az outfit tervezésében és a fotózás vizuális irányának erősítésében.",
    upgrades: [
      { title: "Smink és haj hozzáadása", description: "Professzionális smink és frizura, amely kamera előtt is jól működik, és a te megjelenésedhez igazodik.", priceLabel: "kezdő ár:", price: creativePrice("makeup", "hu"), cta: "összes smink csomag", href: "/hu/make-up-artists" },
      { title: "Styling hozzáadása", description: "Professzionális styling, tanácsadás és beszerzés egy erősebb vizuális koncepcióért és egységes megjelenésért.", priceLabel: "kezdő ár:", price: creativePrice("styling", "hu"), cta: "összes styling csomag", href: "/hu/stylists" },
      { title: "Teljes kreatív csapat", description: "Smink, haj és styling együtt. Ideális választás teljes átalakuláshoz vagy magasabb szintű koncepcióhoz.", priceLabel: "kezdő ár:", price: creativePrice("team", "hu"), cta: "kérj ajánlatot", href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }
    ],
    contactHeading: "Foglalj fotózást rezidens csapatunkkal:", contactSubject: "combined shoot inquiry"
  }
};

export const packagesImages = {
  contact: { src: "/images/wix/reference/packages-contact.jpg", width: 1440, height: 471, alt: "creative photoshoot at aether art space" }
};

const serviceImage = (name, width, height, alt = "") => ({ src: `/images/wix/service/${name}`, width, height, alt });
const wixGalleryImage = (src, width, height, alt, title = "", description = "") => ({
  src,
  width,
  height,
  alt,
  ...(title ? { title } : {}),
  ...(description ? { description } : {})
});

const recoveredCommercialImages = [
  wixLiveGalleryImage("94c0c9_b1dff8bcb8c540f89594dded83cd0f05~mv2.jpg", 1000, 1500, "commercial photography at aether art space", "Portrék a Drag Hungary 2023 győztesének", "Commercial portrait for the Drag Queen Hungary contest winner."),
  wixLiveGalleryImage("94c0c9_6ab3f3fea2884a96a63594d3894670f1~mv2.jpg", 1000, 1500, "commercial photography at aether art space", "Campaign for Drag Hungary events", "Commercial portrait for the Drag Hungary 2022 campaign."),
  wixLiveGalleryImage("94c0c9_8af7c096374f4be7916e549f4f6f8a03~mv2.jpg", 1500, 1000, "commercial photography at aether art space", "Creative campaign", "High-complexity photoshoot with lots of models and extensive use of props on location."),
  wixLiveGalleryImage("94c0c9_1327a19d02af44abaaddb24ce41b17a0~mv2.jpg", 1000, 1250, "commercial photography at aether art space", "Sword – Messer", "Product photography for an artisanal swordmaker.")
];

const recoveredPortraitImages = [
  wixLiveGalleryImage("94c0c9_67a25e62e8664b4e80b37f157a9c0a04~mv2.jpg", 1000, 1500, "portrait photography in Budapest"),
  wixLiveGalleryImage("94c0c9_63a33298fe454f0fa9d3bcd2880b3f5c~mv2.jpg", 1000, 1500, "portrait photography in Budapest"),
  wixLiveGalleryImage("94c0c9_1827aff1ca454abba0f917fce31997e2~mv2.jpg", 2191, 3286, "portrait photography in Budapest")
];

const recoveredFitnessImages = [
  wixLiveGalleryImage("94c0c9_20060b553e7b4c5898c516f9ed2bd6ae~mv2.jpg", 1000, 1250, "fitness photography in Budapest"),
  wixLiveGalleryImage("94c0c9_b6745c05cf4b44b3ac819a8ae248394b~mv2.jpg", 1000, 1500, "fitness photography in Budapest", "Kézenálló fitness modell fotózáson"),
  wixLiveGalleryImage("94c0c9_aa0154deb4854a5c986b815c4c41e0e8~mv2.jpg", 1000, 1500, "fitness photography in Budapest", "Female bodybuilder in the studio"),
  wixLiveGalleryImage("94c0c9_9648fda2075e4854a520abb675fe474c~mv2.jpg", 1000, 1500, "fitness photography in Budapest", "Portré egy fitness fotózáson"),
  wixLiveGalleryImage("94c0c9_76c067d86fac494eae2e56e1b0c3033f~mv2.jpg", 1000, 1250, "fitness photography in Budapest"),
  wixLiveGalleryImage("94c0c9_7e374c4d22aa47b0a41ea9b6b846e939~mv2.jpg", 1000, 1500, "fitness photography in Budapest"),
  wixLiveGalleryImage("94c0c9_1e6241ba49f54bdb9aeefb7c53ea0db6~mv2.jpg", 1000, 1500, "fitness photography in Budapest"),
  wixLiveGalleryImage("94c0c9_73b67d28bccb49c7b2aa2bb3f80492b6~mv2.png", 1500, 1000, "fitness photography in Budapest"),
  wixLiveGalleryImage("94c0c9_a45b7fc4b40441a5a716f10d4aa2828d~mv2.jpg", 1000, 1250, "fitness photography in Budapest", "A classic body builder pose on a fitness photoshoot")
];

const recoveredGlamourImages = [
  wixLiveGalleryImage("94c0c9_3cfb592ee16947d8b276c3a252e36303~mv2.jpg", 1500, 1000, "glamour and boudoir photography in Budapest"),
  wixLiveGalleryImage("94c0c9_b49492f4057e46c3a2f345001b1c0130~mv2.jpg", 1500, 1000, "glamour and boudoir photography in Budapest"),
  wixLiveGalleryImage("94c0c9_c8d2e26395984e628feda5d083ffd6a2~mv2.jpg", 1000, 1500, "glamour and boudoir photography in Budapest"),
  wixLiveGalleryImage("94c0c9_12c07c0ca793419aad3efe78a2462566~mv2.jpg", 1000, 1500, "glamour and boudoir photography in Budapest"),
  wixLiveGalleryImage("94c0c9_6fb3e40ad9d042ed81499f5523e17174~mv2.jpg", 1000, 1500, "glamour and boudoir photography in Budapest"),
  wixLiveGalleryImage("94c0c9_819774ebb6dd489c9cf0ec1a435f7d3d~mv2.jpg", 1000, 1500, "glamour and boudoir photography in Budapest")
];

const recoveredPetImages = [
];

export const serviceImages = {
  commercial: [
    { ...serviceImage("commercial-01.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Pumpfreak", description: "Product images with a model for an upcoming gymwear brand." }, { ...serviceImage("commercial-02.png", 1000, 800, "commercial photography at aether art space"), title: "Mesotica skincare", description: "Product photography for a skincare product family." }, { ...serviceImage("commercial-03.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Pumpfreak", description: "Product images with a model for an upcoming gymwear brand." }, { ...serviceImage("commercial-04.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Sword – Messer", description: "Product photography for an artisanal swordmaker." }, { ...serviceImage("commercial-05.jpg", 1500, 1000, "commercial photography at aether art space"), title: "Brand image photography", autoMetadata: false }, { ...serviceImage("commercial-06.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Hungarikum perfume", description: "Marketing photography in nature for a Hungarian luxury perfume brand." }, { ...serviceImage("commercial-07.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Commodity Gold – perfume", description: "Commercial photography for a contemporary American fragrance brand." }, { ...serviceImage("commercial-08.jpg", 1500, 1000, "commercial photography at aether art space"), title: "Product photography – artisanal candle holders", description: "Product photography for a Spanish artisan." }, { ...serviceImage("commercial-09.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Brand image photography", description: "An ice skater and her trainer in the studio." }, { ...serviceImage("commercial-10.jpg", 1000, 1500, "commercial photography at aether art space"), title: "Drag Queen Hungary 2021 winner", description: "Commercial portrait for the Drag Queen 2021 contest first prize winner." }, ...recoveredCommercialImages
  ],
  corporate: [
    { ...serviceImage("corporate-01.jpg", 1000, 1500, "corporate portrait photography"), title: "Corporate portrait", description: "Part of a company portrait session for Cambridge Mobile Telematics in their Budapest office." }, { ...serviceImage("corporate-02.jpg", 666, 999, "corporate portrait photography"), title: "Executive portrait", description: "Portrait for a finance entrepreneur in the studio." }, { ...serviceImage("corporate-03.png", 1000, 667, "corporate team photography"), title: "Beautician entrepreneur – business portrait", description: "Business portrait photoshoot in the studio for a beautician entrepreneur." }, { ...serviceImage("corporate-04.jpg", 666, 999, "corporate portrait photography"), title: "Business portrait", description: "Professional portrait as part of a company photoshoot for a digital marketing specialist." }, { ...serviceImage("corporate-05.jpg", 1000, 1500, "corporate portrait photography"), title: "Offsite candid shots", description: "Company culture photography at an offsite location with Octomind, an AI tech company." }, { ...serviceImage("corporate-06.jpg", 1000, 1500, "corporate portrait photography"), title: "Octomind – team photo", description: "Team photo for an AI tech startup on location." }, { ...serviceImage("corporate-07.jpg", 666, 999, "corporate team photography"), title: "Executive portrait", description: "Business portrait in the studio." }
  ],
  portrait: [
    { ...serviceImage("portrait-01.jpg", 1000, 1500, "portrait photography in Budapest"), title: "Executive portrait", description: "Business portrait in the studio." }, serviceImage("portrait-02.jpg", 1000, 1500, "portrait photography in Budapest"), serviceImage("portrait-03.jpg", 1500, 1000, "portrait photography in Budapest"), serviceImage("portrait-04.jpg", 2688, 4033, "portrait photography in Budapest"), serviceImage("portrait-05.jpg", 1000, 1500, "portrait photography in Budapest"), serviceImage("portrait-06.jpg", 2688, 4032, "portrait photography in Budapest"), serviceImage("portrait-07.jpg", 1500, 1000, "portrait photography in Budapest"), serviceImage("portrait-08.jpg", 666, 999, "portrait photography in Budapest"), serviceImage("portrait-09.jpg", 1000, 1250, "portrait photography in Budapest"),
    serviceImage("portrait-top-01.jpg", 1000, 1500, "close-up artistic portrait photography in Budapest"), serviceImage("portrait-top-02.jpg", 1000, 1500, "pink-haired fashion portrait photography in Budapest"), serviceImage("portrait-top-03.jpg", 1000, 1500, "dramatic studio portrait photography in Budapest"), serviceImage("portrait-top-04.jpg", 1000, 1500, "outdoor portrait photography in Budapest"), serviceImage("portrait-top-05.jpg", 1000, 1500, "artistic portrait photography in Budapest"), serviceImage("portrait-top-06.jpg", 1000, 1500, "business portrait photography in Budapest"), serviceImage("portrait-top-07.jpg", 1000, 1500, "outdoor lifestyle portrait photography in Budapest"), serviceImage("portrait-top-08.jpg", 1000, 1500, "artistic profile portrait photography in Budapest"), serviceImage("portrait-top-09.jpg", 2390, 3707, "casual portrait photography in Budapest"), ...recoveredPortraitImages
  ],
  fitness: [
    serviceImage("fitness-01.jpg", 1500, 1000, "fitness photography in Budapest"), serviceImage("fitness-02.jpg", 1000, 1500, "fitness photography in Budapest"), serviceImage("fitness-03.jpg", 1000, 1500, "fitness photography in Budapest"), serviceImage("fitness-04.jpg", 1500, 1000, "fitness photography in Budapest"), serviceImage("fitness-05.jpg", 1000, 1500, "fitness photography in Budapest"), serviceImage("fitness-06.jpg", 3648, 4560, "fitness photography in Budapest"), serviceImage("fitness-07.jpg", 1000, 1500, "fitness photography in Budapest"), serviceImage("fitness-08.jpg", 1500, 1000, "fitness photography in Budapest"), serviceImage("fitness-09.jpg", 1000, 1250, "fitness photography in Budapest"), serviceImage("fitness-10.jpg", 1600, 2400, "aerial fitness photography in Budapest"), serviceImage("fitness-11.jpg", 1600, 2400, "aerial fitness photography in Budapest"), serviceImage("fitness-12.jpg", 1920, 2400, "fitness portrait photography in Budapest"), serviceImage("fitness-13.jpg", 1600, 2400, "fitness portrait photography in Budapest"), serviceImage("fitness-14.jpg", 2400, 1600, "fitness photography for athletes in Budapest"), ...recoveredFitnessImages
  ],
  fitnessAudience: [
    serviceImage("fitness-audience-01.jpg", 1000, 1500, "fitness photography for personal milestones"), serviceImage("fitness-audience-02.jpg", 1000, 1250, "fitness photography for personal trainers"), serviceImage("fitness-audience-03.png", 1000, 1000, "yoga photography in Budapest"), serviceImage("fitness-audience-04.jpg", 1000, 1500, "fitness photography for athletes"), serviceImage("fitness-audience-05.jpg", 1000, 1500, "wellness and lifestyle photography")
  ],
  clients: [
    serviceImage("client-01.png", 360, 360, "Octomind logo"), serviceImage("client-02.png", 372, 372, "Arriva logo"), serviceImage("client-03.png", 372, 372, "Sunme logo"), serviceImage("client-04.png", 372, 372, "Orthograph logo"), serviceImage("client-05.png", 360, 360, "Valio Solutions logo")
  ]
};

export const corporateGalleryImages = [
  wixGalleryImage("/images/wix/corporate/external-01.jpg", 317, 476, "corporate portrait photography", "Corporate portrait", "Part of a company portrait session for Cambridge Mobile Telematics in their Budapest office."),
  wixGalleryImage("/images/wix/corporate/external-02.jpg", 317, 476, "corporate portrait photography", "Executive portrait", "Portrait for a finance entrepreneur in the studio."),
  wixGalleryImage("/images/wix/corporate/external-03.jpg", 317, 476, "corporate portrait photography", "Beautician entrepreneur – business portrait", "Business portrait photoshoot in the studio for a beautician entrepreneur."),
  wixGalleryImage("/images/wix/corporate/external-04.jpg", 165, 247, "corporate portrait photography", "Business portrait", "Professional portrait as part of a company photoshoot for a digital marketing specialist."),
  wixGalleryImage("/images/wix/corporate/external-05.jpg", 165, 247, "office lifestyle photography", "Offsite candid shots", "Company culture photography at an offsite location with Octomind, an AI tech company."),
  wixGalleryImage("/images/wix/corporate/external-06.png", 335, 224, "corporate team photography", "Octomind – team photo", "Team photo for an AI tech startup on location."),
  wixGalleryImage("/images/wix/corporate/external-07.jpg", 317, 476, "corporate portrait photography", "Executive portrait", "Business portrait in the studio."),
  wixGalleryImage("/images/wix/corporate/external-08.jpg", 317, 476, "event and team building photography"),
  wixGalleryImage("/images/wix/corporate/external-09.jpg", 317, 476, "office lifestyle photography"),
  wixGalleryImage("/images/corporate-octomind-daniel.jpg", 4000, 6000, "Octomind executive portrait"),
  wixGalleryImage("/images/corporate-octomind-team.jpg", 3884, 2589, "Octomind team lifestyle portrait")
];

// Package content is intentionally page-specific. PriceSection only provides the shared presentation.
export const photoPackageSets = {
  christmas: {
    en: [
      { title: "Small Christmas Photoshoot Package", description: "get a couple of photos together with your significant other", price: "39.000. HUF", features: ["studio rent included", "6 high quality photographs", "single outfit", "couples"] },
      { title: "Medium Christmas Photoshoot Package", description: "a good choice for families for their yearly holiday photos", price: "59.000. HUF", features: ["studio rent included", "15 high quality photographs", "up to 3 outfits", "2 adults + children"] },
      { title: "Large Christmas Photoshoot Package", description: "perfect for large families and groups for holiday photos", price: "79.000. HUF", features: ["studio rent included", "21 high quality photographs", "up to 3 outfits", "2+ adults + children"] }
    ],
    hu: [
      { title: "Kis Karácsonyi Fotózás Csomag", description: "készíts néhány képet a pároddal studiónkban", price: "39.000. Ft", features: ["studió bérlés", "6 magas minőségű fotó", "fotók 1 öltözékkel", "pároknak"] },
      { title: "Közepes Karácsonyi Fotózás Csomag", description: "jó választás családoknak az éves karácsonyi fotóikhoz", price: "59.000. Ft", features: ["studió bérlés", "15 magas minőségű fotó", "fotók akár 3 öltözékkel", "2 felnőtt + gyerekek"] },
      { title: "Nagy Karácsonyi Fotózás Csomag", description: "tökéletes nagy családoknak és csoportoknak ünnepi fotókhoz", price: "79.000. Ft", features: ["studió bérlés", "21 magas minőségű fotó", "fotók akár 3 öltözékkel", "2+ felnőtt + gyerekek"] }
    ]
  },
  portrait: {
    en: [
      { title: "Small Portrait Photoshoot Package", description: "try out a photoshoot with a couple of strong pictures", price: "from 39.000. HUF / person", features: ["studio rent included", "6 magazine quality photographs", "single outfit", "single studio setting", "single model"] },
      { title: "Medium Portrait Photoshoot Package", description: "a good choice for a standard photoshoot with a mix of pictures", price: "from 59.000. HUF", features: ["studio rent included", "15 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "1-2 models"] },
      { title: "Large Portrait Photoshoot Package", description: "creative, powerful pictures, crazy concepts or just lots of pictures", price: "from 79.000. HUF", features: ["studio rent included", "21 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "from a single model to groups"] }
    ],
    hu: [
      { title: "Kis Portré Fotózás Csomag", description: "próbáld ki a fotózást néhány erős képpel", price: "39.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "6 magazin minőségű fénykép", "1 outfit", "1 stúdió beállítás", "1 modell"] },
      { title: "Közepes Portré Fotózás Csomag", description: "ideális választás egy standard fotózáshoz diverz fotókkal", price: "59.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "15 magazin minőségű fénykép", "akár 3 öltözet", "akár 3 stúdió beállítás", "1-2 modell"] },
      { title: "Nagy Portré Fotózás Csomag", description: "kreatív, erőteljes fotók, elrugaszkodott koncepciók vagy még több kép", price: "79.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "21 magazin minőségű fénykép", "akár 3 öltözet", "akár 3 stúdió beállítás", "1 modelltől csoportokig"] }
    ]
  },
  glamour: {
    en: [
      { title: "Small Glamour Photoshoot Package", description: "try out a photoshoot with a couple of strong pictures", price: "39.000. HUF", features: ["studio rent included", "6 magazine quality photographs", "single outfit", "single studio setting", "single model"] },
      { title: "Medium Glamour Photoshoot Package", description: "a good choice for a standard photoshoot with a mix of pictures", price: "59.000. HUF", features: ["studio rent included", "15 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "1-2 models"] },
      { title: "Large Glamour Photoshoot Package", description: "creative, powerful pictures, crazy concepts or just lots of pictures", price: "79.000. HUF", features: ["studio rent included", "21 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "from a single model to groups"] }
    ],
    hu: [
      { title: "Kis Glamour Fotózás Csomag", description: "próbáld ki a fotózást pár hatásos képpel", price: "39.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "5 magazin minőségű fénykép", "1 öltözet", "1 stúdió beállítás", "1 modell"] },
      { title: "Közepes Glamour Fotózás Csomag", description: "jó választás egy glamour, boudoir, vagy akt fotózáshoz", price: "59.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "15 magazin minőségű fénykép", "akár 3 öltözet", "akár 3 stúdió beállítás", "1-2 modell"] },
      { title: "Nagy Glamour Fotózás Csomag", description: "kreatív, látványos és nagyszabású ötletekhez, vagy csak sok képhez", price: "79.000. HUF", features: ["stúdióbérleti díjat tartalmazza", "21 magazin minőségű fénykép", "akár 3 öltözet", "akár 3 stúdió beállítás", "1 modelltől csoportokig"] }
    ]
  },
  models: {
    en: [
      { title: "Model Polaroids / Digitals Photoshoot Package", description: "the first step in your modelling career", price: "39.000. HUF", features: ["4 standard model digital picture", "standard pdf model polaroid card", "single outfit", "single studio setting", "studio rent included"] },
      { title: "Model Portfolio Starter Photoshoot Package", description: "start your modelling career with a couple of strong shots that show you are suitable for different styles", price: "79.000. HUF", features: ["4 standard model digital pictures", "standard PDF model polaroid card", "additional 15 magazine-quality photographs", "up to 3 outfits", "up to 3 studio settings", "studio rent included"] },
      { title: "Complete Model Portfolio Photoshoot Package", description: "present yourself in the most professional way with a printed lookbook and a diverse portfolio", price: "149.000. HUF", features: ["4 standard model digital picture", "standard pdf model polaroid card", "enough pictures to fill your 30 page lookbook", "up to 3 outfits", "up to 3 studio settings", "studio rent included"] }
    ],
    hu: [
      { title: "Modell Polaroid / Digitals Fotózás Csomag", description: "modellkarriered első lépése", price: "39.000. HUF", features: ["4 standard modell digitals kép", "standard pdf modell polaroid kártya", "1 outfit", "1 stúdióbeállítás", "stúdióbérlet"] },
      { title: "Modell Portfólió Starter Fotózás Csomag", description: "kezdd el modellkarriered néhány erős képpel, amelyek megmutatják, hogy különböző stílusokhoz is alkalmas vagy", price: "79.000. HUF", features: ["4 standard modell digitals kép", "standard pdf modell polaroid kártya", "további 15 magazin minőségű fénykép", "akár 3 outfit", "akár 3 stúdióbeállítás", "stúdióbérlet"] },
      { title: "Teljes Modell Portfólió Fotózás Csomag", description: "mutasd be magad a legprofesszionálisabb módon nyomtatott lookbookkal és sokszínű portfólióval", price: "149.000. HUF", features: ["4 standard modell digitals kép", "standard pdf modell polaroid kártya", "elegendő kép egy 30 oldalas lookbook kitöltéséhez", "akár 3 outfit", "akár 3 stúdióbeállítás", "stúdióbérlet"] }
    ]
  },
  pet: {
    en: [
      { title: "Small Pet Photoshoot Package", description: "get a couple of nice pictures of your pet in the studio", price: "39.000. HUF", features: ["studio rent included", "6 magazine-quality photographs", "single outfit", "single studio setting", "one pet"] },
      { title: "Medium Pet Photoshoot Package", description: "get a photograph together with your pet(s)", price: "59.000. HUF", features: ["studio rent included", "15 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "multiple pets or together with owner"] },
      { title: "Large Pet Photoshoot Package", description: "creative, powerful pictures, crazy concepts or just lots of pictures", price: "79.000. HUF", features: ["studio rent included", "21 magazine quality photographs", "up to 3 outfits", "up to 3 studio settings", "many pets or group shots"] }
    ],
    hu: [
      { title: "Kis Háziállat Fotózási Csomag", description: "készíttes néhány szép képet kedvencedről a stúdióban", price: "39.000. HUF", features: ["stúdió bérleti díj", "6 magazinminőségű fénykép", "1 stúdióbeállítás", "1 háziállat"] },
      { title: "Közepes Háziállat Fotózási Csomag", description: "készíttes közös képeket kedvenceddel vagy több kisállattal", price: "59.000. HUF", features: ["stúdió bérleti díj", "15 magazinminőségű fénykép", "legfeljebb 3 öltözék", "legfeljebb 3 stúdióbeállítás", "több háziállat vagy közös fotózás a gazdival"] },
      { title: "Nagy Háziállat Fotózási Csomag", description: "kreatív képek, különleges koncepciók vagy egyszerűen sok fotó", price: "79.000. HUF", features: ["stúdió bérleti díj", "21 magazinminőségű fénykép", "legfeljebb 3 öltözék", "legfeljebb 3 stúdióbeállítás", "több háziállat vagy közös fotózás a gazdival, akár csoportosan"] }
    ]
  }
};

photoPackageSets.christmas.de = [
  { title: "Kleines Weihnachts-Fotoshooting", description: "Ein paar schöne Bilder mit deinem Lieblingsmenschen", price: "39.000 HUF", features: ["Studio-Miete inklusive", "6 hochwertige Fotos", "ein Outfit", "für Paare"] },
  { title: "Mittleres Weihnachts-Fotoshooting", description: "Ideal für Familien und ihre jährlichen Weihnachtsfotos", price: "59.000 HUF", features: ["Studio-Miete inklusive", "15 hochwertige Fotos", "bis zu 3 Outfits", "2 Erwachsene + Kinder"] },
  { title: "Großes Weihnachts-Fotoshooting", description: "Perfekt für große Familien und Gruppen", price: "79.000 HUF", features: ["Studio-Miete inklusive", "21 hochwertige Fotos", "bis zu 3 Outfits", "2+ Erwachsene + Kinder"] }
];
for (const key of ["portrait", "glamour", "models", "pet"]) {
  const labels = { portrait: ["Porträt", "Porträt"], glamour: ["Glamour", "Glamour"], models: ["Model", "Model"], pet: ["Tier", "Tier"] }[key];
  const base = photoPackageSets[key].en;
  photoPackageSets[key].de = base.map((item, index) => ({ ...item, title: `${["Kleines", "Mittleres", "Großes"][index]} ${labels[0]}-Fotoshooting-Paket`, description: index === 0 ? `Ein kompakter Einstieg in die ${labels[1]}fotografie` : index === 1 ? `Eine vielseitige Serie für dein ${labels[1]}-Shooting` : `Für kreative Konzepte und umfangreiche ${labels[1]}-Serien`, price: item.price.replace("from ", "ab ").replace(". HUF", " HUF"), features: item.features.map((feature) => feature.replace("studio rent included", "Studio-Miete inklusive").replace("from a single model to groups", "ein Model bis zur Gruppe").replace("magazine quality", "magazinreife").replace("magazine-quality", "magazinreife").replace("photographs", "Fotos").replace("single outfit", "ein Outfit").replace("up to 3 outfits", "bis zu 3 Outfits").replace("single studio setting", "ein Set").replace("up to 3 studio settings", "bis zu 3 Sets").replace("single model", "ein Model").replace("1-2 models", "1–2 Models").replace("one pet", "ein Haustier").replace("multiple pets or together with owner", "mehrere Haustiere oder gemeinsam mit ihrem Menschen").replace("many pets or group shots", "mehrere Haustiere oder Gruppenaufnahmen")) }));
}

// Model-digitals packages use niche terminology that should read naturally in German.
photoPackageSets.models.de = [
  { title: "Kleines Model-Digitals-Fotoshooting-Paket", description: "Der erste Schritt in deine Modelkarriere.", price: "39.000 HUF", features: ["4 standardisierte Model-Digitals", "PDF-Modelkarte", "ein Outfit", "ein Set", "Studio-Miete inklusive"] },
  { title: "Model-Portfolio-Starter-Paket", description: "Eine vielseitige Serie starker Bilder, die deine Eignung für unterschiedliche Stile zeigt.", price: "79.000 HUF", features: ["4 standardisierte Model-Digitals", "PDF-Modelkarte", "zusätzlich 15 magazinreife Fotos", "bis zu 3 Outfits", "bis zu 3 Sets", "Studio-Miete inklusive"] },
  { title: "Komplettes Model-Portfolio-Paket", description: "Präsentiere dich mit einem gedruckten Lookbook und einem vielseitigen Portfolio professionell.", price: "149.000 HUF", features: ["4 standardisierte Model-Digitals", "PDF-Modelkarte", "genug Fotos für dein 30-seitiges Lookbook", "bis zu 3 Outfits", "bis zu 3 Sets", "Studio-Miete inklusive"] }
];

export const weddingCreativeUpgrades = Object.fromEntries(["en", "hu", "de"].map((language) => [language, [
  { title: language === "hu" ? "Menyasszonyi smink" : language === "de" ? "Braut-Make-up" : "Bridal Makeup", priceLabel: language === "hu" ? "kezdőár" : language === "de" ? "ab" : "starting from", price: "29.000 HUF", href: `${language === "en" ? "" : `/${language}`}/make-up-artists` },
  { title: language === "hu" ? "Menyasszonyi frizura" : language === "de" ? "Brautfrisur" : "Bridal Hair", priceLabel: language === "hu" ? "kezdőár" : language === "de" ? "ab" : "starting from", price: "19.000 HUF", href: `${language === "en" ? "" : `/${language}`}/make-up-artists` },
  { title: "Styling", priceLabel: language === "hu" ? "kezdőár" : language === "de" ? "ab" : "starting from", price: "35.000 HUF", href: `${language === "en" ? "" : `/${language}`}/stylists` }
]]));

export const commonUpgrades = {
  en: [
    { title: "Add Make up & Hair", priceLabel: "starting at", price: creativePrice("makeup", "en"), href: "/make-up-artists" },
    { title: "Add Styling", priceLabel: "starting from", price: creativePrice("styling", "en"), href: "/stylists" },
    { title: "Complete Creative Team", priceLabel: "starting at", price: creativePrice("team", "en"), href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }
  ],
  hu: [
    { title: "Smink és haj", priceLabel: "kezdőár", price: creativePrice("makeup", "hu"), href: "/hu/make-up-artists" },
    { title: "Styling", priceLabel: "kezdőár", price: creativePrice("styling", "hu"), href: "/hu/stylists" },
    { title: "Teljes kreatív csapat", priceLabel: "kezdőár", price: creativePrice("team", "hu"), href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }
  ],
  de: [
    { title: "Make-up & Hair dazu buchen", priceLabel: "ab", price: creativePrice("makeup", "de"), href: "/de/make-up-artists" },
    { title: "Styling dazu buchen", priceLabel: "ab", price: creativePrice("styling", "de"), href: "/de/stylists" },
    { title: "Komplettes Kreativteam", priceLabel: "ab", price: creativePrice("team", "de"), href: "mailto:photostudio.aether@gmail.com?subject=combined%20shoot%20inquiry" }
  ]
};

export const serviceContent = {
  commercial: {
    en: { hero: "Hire our professional photographers for your commercial photo project", intro: ["At Aether Art Space, we provide high-end commercial photography services in Budapest that help brands stand out and communicate their story with impact. Our in-house professional photographers create polished visuals that support your marketing, advertising, and branding goals.", "We deliver studio-quality commercial photography for product launches, corporate campaigns, and creative content for social media — images that capture attention and build trust."], servicesHeading: "Our Commercial Photography Services", servicesLead: "We offer a wide range of solutions for businesses and creative professionals, including:", services: [["Advertising Campaigns", "High-impact photography designed for billboards, print, and digital campaigns."], ["Lifestyle & Branding Photography", "Visual storytelling that shows your products or services in action."], ["Corporate Photography", "Executive portraits, team photos, and office lifestyle shoots that elevate your brand image."], ["Product Photography", "Clean, detailed shots perfect for e-commerce, catalogs, and advertising."], ["Content for Social Media", "Engaging, scroll-stopping visuals optimized for Instagram, LinkedIn, and Facebook."]], servicesTail: "Each project is tailored to your brand identity and visual strategy, ensuring your images make the right impression.", offer: "Ask for an offer via email at photostudio.aether@gmail.com", clients: "Our Clients" },
    hu: { hero: "Bízd meg professzionális fotósainkat a kereskedelmi fotóprojekteddel", intro: ["Az Aether Art Space magas színvonalú reklámfotózási szolgáltatásokat Budapesten kínál, amelyek segítenek a márkáknak kitűnni és hatásosan elmesélni a történetüket. Saját, házon belüli profi fotósaink gondosan megkomponált vizuális anyagokat készítenek, amelyek támogatják a marketing-, hirdetési- és brandingcélokat.", "Stúdióminőségű reklámfotókat biztosítunk termékbevezetésekhez, vállalati kampányokhoz és kreatív közösségimédia-tartalmakhoz – olyan képeket, amelyek megragadják a figyelmet és bizalmat építenek."], servicesHeading: "Reklámfotózási szolgáltatásaink", servicesLead: "Széleskörű megoldásokat kínálunk vállalkozásoknak és szakembereknek:", services: [["Reklámkampányok", "Erőteljes, figyelemfelkeltő fotók óriásplakátokhoz, nyomtatott és digitális kampányokhoz."], ["Lifestyle és branding fotózás", "Vizuális történetmesélés, amely bemutatja termékeidet vagy szolgáltatásaidat használat közben."], ["Vállalati fotózás", "Vezetői portrék, csapatfotók és irodai életképek, amelyek emelik a cég arculatát."], ["Termékfotózás", "Letisztult, részletgazdag képek e-kereskedelemhez, katalógusokhoz és hirdetésekhez."], ["Közösségimédia tartalmak", "Vonzó, figyelemfelkeltő vizuális anyagok, optimalizálva Instagramra, LinkedInre és Facebookra."]], servicesTail: "Minden projektet a márka arculatához és vizuális stratégiájához igazítunk, hogy a képek a legjobb benyomást keltsék.", offer: "Kérj egy ajánlatot reklámfotózásodhoz emailen a photostudio.aether@gmail.com-on", clients: "Ügyfeleink" }
  },
  portrait: {
    en: { hero: "business, casual or artistic portraits for private or commercial use", intro: ["At Aether Art Space, we specialize in professional portrait photography that captures personality, style, and confidence. Whether you need polished business portraits, relaxed casual images, engaging dating profile photos, or creative portraits for private and commercial use, we create refined, high-quality visuals that reflect who you are and how you want to be seen."], packageHeading: "Portrait Photography Packages", packageLead: "studio rent price included in all packages", firstTimers: "First timers are welcome!", studioHeading: "our Budapest photo studio", studioIntro: "The Aether Art Space studio is designed to be both professional and welcoming, creating the perfect atmosphere for all types of portrait photoshoots. We know that a comfortable, supportive environment helps every client feel relaxed and confident in front of the camera, so we’ve built a space that balances professionalism, comfort, and creativity.", studioBullets: ["Professional Setup – equipped with high-end lighting, versatile backdrops, and creative sets to capture every style of portrait", "Comfort First – a private, cozy lounge where you can relax and prepare before your session", "Makeup & Styling Station – a dedicated desk with perfect lighting for touch-ups, hair, and professional makeup", "Coffee & Refreshments – because feeling comfortable starts with thoughtful details and warm hospitality", "Spacious & Flexible – designed to accommodate business headshots, lifestyle portraits, dating photos, or creative commercial sessions with ease"], studioTail: "Whether you’re booking a professional business portrait, a casual lifestyle session, or personal portraits for dating or private use, our studio ensures a smooth and enjoyable experience from start to finish. It’s a safe and inspiring space where you can express yourself freely — with every detail optimized for timeless, high-quality results." },
    hu: { hero: "üzleti, társkereső vagy bármilyen felhasználásra szánt portrék magánszemélyeknek és vállalkozásoknak", intro: ["Az Aether Art Space professzionális portréfotózásra specializálódott, amely megragadja a személyiséget, a stílust és a magabiztosságot. Legyen szó igényes üzleti portrékról, laza, hétköznapi fotókról, figyelemfelkeltő társkereső profilképekről vagy kreatív portrékról magán- és kereskedelmi felhasználásra, mi kifinomult, magas minőségű vizuális anyagokat készítünk, amelyek visszaadják, ki vagy, és azt is, hogyan szeretnéd, hogy mások lássanak."], packageHeading: "Portréfotózási csomagjaink", packageLead: "minden csomag tartalmazza a stúdióbérlést is", firstTimers: "Első alkalommal is!", studioHeading: "Budapesti stúdiónk", studioIntro: "Az Aether Art Space stúdiót úgy alakítottuk ki, hogy egyszerre legyen professzionális és barátságos, megteremtve a tökéletes hangulatot minden típusú portréfotózáshoz. Tudjuk, hogy a kényelmes és támogató környezet segít abban, hogy minden ügyfél nyugodtnak és magabiztosnak érezze magát a kamera előtt, ezért egy olyan teret hoztunk létre, amely a professzionalizmust, a kényelmet és a kreativitást egyensúlyba hozza.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, sokoldalú hátterek és kreatív díszletek, hogy minden portréstílust megörökítsünk", "Kényelem mindenekelőtt – privát, hangulatos lounge, ahol ellazulhatsz és felkészülhetsz a fotózásra", "Smink- és styling sarok – külön asztal tökéletes világítással a smink, a haj és a kisebb igazítások számára", "Kávé és frissítők – mert a komfortérzet a figyelmes részletekkel és a meleg vendégszeretettel kezdődik", "Tágas és rugalmas tér – üzleti portrékhoz, lifestyle fotókhoz, társkereső profilképekhez vagy kreatív, kereskedelmi célú fotózásokhoz egyaránt"], studioTail: "Akár egy üzleti portrét, egy laza lifestyle fotózást vagy személyes portrékat szeretnél társkeresőhöz vagy magáncélra, stúdiónk elejétől a végéig gördülékeny és élvezetes élményt nyújt. Ez egy biztonságos és inspiráló hely, ahol szabadon kifejezheted önmagad – minden részlet úgy van megtervezve, hogy időtálló, magas minőségű eredményt adjon." }
  },
  corporate: {
    en: { hero: "business portraits in Budapest for individuals, teams or the entire company", intro: ["At Aether Art Space, we specialize in professional corporate photography that helps your business put its best image forward. Whether you need executive headshots, team portraits, or branding photos for marketing campaigns, we create polished, high-quality visuals that reflect your company’s identity."], whatHeading: "What we can create for your business", whatIntro: "We start by understanding how many people need to be photographed, where the images will be used, and whether the session should happen in the studio or at your office. After the shoot, selected images are edited in a consistent style and delivered for web, LinkedIn, press, or internal use.", services: ["LinkedIn and CV headshots", "Executive, leadership and founder portraits", "Team photos", "Office lifestyle images", "Website and about page images", "Event and team building photography"], sections: [["Corporate Headshots and Team Photos", "We create professional corporate headshots, team photos, and business portraits for companies in Budapest. The goal is a consistent, polished visual identity across LinkedIn profiles, company websites, press materials, internal directories, and employer branding campaigns."], ["For Small Teams and Larger Companies", "If you need portraits for a founder team, a few new employees, or a full company photo day, we can plan the session around your team size and schedule. Sessions can also be organized in our Budapest studio or, depending on the project, on-site at your office."], ["Consistent Look for Every Employee", "Corporate portraits work best when the lighting, background, framing, and editing style are consistent. We help define a clean visual direction before the shoot, then guide each person quickly and calmly so the final images feel professional without looking stiff."]], packageHeading: "Our Corporate Photography Packages", packageLead: "tailored to your needs and company size", packages: [{title:"Executive Portrait Package",description:"powerful portraits that fits your companies brand",price:"from 49.000. HUF / person",features:["5 magazine quality photos of each person","studio rent if needed"]},{title:"Small Business Package",description:"ideal for 2-10 people",price:"from 89.000. HUF",features:["high quality photo of each person","2–3 group photos","studio rent if needed"]},{title:"Medium Business Package",description:"ideal for 10-40 people",price:"from 159.000. HUF",features:["high quality photo of each person","2–3 group photos","studio rent if needed"]},{title:"Large Corporate package",description:"ideal for 40+ people",price:"ask for an offer",features:["high quality photo of each person","2–3 group photos","studio rent if needed"]},{title:"Office or Lifestyle Shots",description:"gallery to showcase your company culture and workplace",price:"129.000. / half day",features:["includes 50-100 edited photos at your location"]}], studioHeading: "our Budapest photo studio", studioIntro: "The Aether Art Space studio is designed to be both professional and welcoming, making it the perfect setting for corporate photoshoots of any size. We know that a comfortable atmosphere helps people look and feel their best in front of the camera, so we’ve created an environment that supports both efficiency and ease.", studioBullets: ["Professional Setup – equipped with high-end lighting, backdrops, and photography gear", "Comfort First – a cozy waiting area where teams can relax before their session", "Makeup & Styling Station – a dedicated desk with good lighting for touch-ups and preparation", "Coffee & Refreshments – because a great shoot often starts with great coffee", "Spacious & Flexible – designed to accommodate both individuals and larger groups comfortably"], studioTail: "Whether you’re booking headshots for executives or a full corporate branding session, our studio provides a smooth experience from start to finish. It’s a space where teams feel taken care of and where every detail is optimized for high-quality results.", approachHeading: "Our approach", approach: "Our photographers blend artistic vision with professional precision. We bring mobile studio setups directly to your office or welcome teams to our creative studio environment. With an emphasis on lighting, composition, and retouching, we ensure every image communicates confidence and credibility.", clients: "Our Clients", faqHeading: "FAQ", faq: [["Can you photograph our whole team?", "Yes. We can photograph small teams, leadership groups, or larger company teams. For bigger groups, we plan the timing in advance so the process stays efficient."], ["Can you come to our office?", "Yes, depending on the project. Corporate sessions can be arranged in our Budapest studio or on-site at your office if that works better for your team."], ["Can all employee portraits have the same style?", "Yes. We can use consistent lighting, background, framing, and editing so the final portraits work together on your website, LinkedIn, or internal company materials."], ["How should employees prepare?", "We recommend clean, simple clothing that matches your company image. Before the shoot, we can give basic guidance on outfits, colors, and what to avoid."], ["Can you provide images for LinkedIn and our website?", "Yes. Final images can be delivered in formats suitable for LinkedIn, company websites, press materials, and internal profiles."]] },
    hu: { hero: "üzleti portrék Budapesten egyéneknek, csapatoknak, vagy teljes cégeknek", intro: ["Az Aether Art Space a professzionális vállalati fotózásra specializálódott, amely segít abban, hogy cége a legjobb arcát mutassa. Legyen szó vezetői portrékról, csapatfotókról vagy arculati képekről marketingkampányokhoz, mi kifinomult, magas minőségű vizuális anyagokat készítünk, amelyek hitelesen tükrözik vállalata arculatát."], whatHeading: "Milyen képeket készíthetünk?", whatIntro: "Először egyeztetjük, hány embert kell fotózni, mire fogjátok használni a képeket, és hogy a fotózás stúdióban vagy az irodátokban történjen-e. A fotózás után a kiválasztott képeket egységes stílusban retusáljuk, majd webre, LinkedInre, sajtóanyagokhoz vagy belső céges használatra alkalmas formátumban adjuk át.", services: ["LinkedIn és CV portrék", "Vezetői, executive és founder portrék", "Csapatképek", "Irodai lifestyle képek", "Weblap és rólunk oldal tartalom", "Esemény- és csapatépítés fotózás"], sections: [["Céges portrék és csapatfotók", "Professzionális céges portrékat, csapatfotókat és üzleti profilképeket készítünk budapesti vállalkozásoknak. A cél az egységes, igényes vizuális megjelenés LinkedIn profilokhoz, céges weboldalakhoz, sajtóanyagokhoz, belső munkatársi profilokhoz és employer branding kampányokhoz."], ["Kisebb csapatoknak és nagyobb cégeknek is", "Akár alapítói portrékra, néhány új munkatárs fotózására, akár egy teljes céges fotónapra van szükség, a fotózást a csapat méretéhez és időbeosztásához igazítjuk. A fotózás történhet budapesti stúdiónkban, vagy a projekt jellegétől függően akár a cégetek irodájában is."], ["Egységes megjelenés minden munkatársnak", "A céges portrék akkor működnek igazán jól, ha a világítás, háttér, képkivágás és utómunka stílusa egységes. A fotózás előtt segítünk meghatározni a vizuális irányt, majd minden résztvevőt gyorsan és nyugodtan végigvezetünk a folyamaton, hogy a végeredmény professzionális legyen, de ne tűnjön merevnek."]], packageHeading: "Vállalati fotózás csomagjaink", packageLead: "a cég igényeire és méretéhez szabva", packages: [{title:"Vezetői Portrék",description:"hatásos portrék vezetőkről, melyek tükrözik a cég mentalitását",price:"49.000. Ft / főtől",features:["5db retusált fotó magazin minőségben","studió bérlés"]},{title:"Kis Vállalati Csomag",description:"2-10 főnek ideális",price:"89.000. Ft-tól",features:["fejenként 1 db magas minőségű kép","2–3 csoportkép","studió bérlés igény szerint"]},{title:"Közepes Vállalati Csomag",description:"10-40 főnek ideális",price:"159.000. Ft-tól",features:["fejenként 1 db magas minőségű kép","2–3 csoportkép","studió bérlés igény szerint"]},{title:"Nagy Vállalati Csomag",description:"40+ főnek ideális",price:"kérjen ajánlatot",features:["fejenként 1 db magas minőségű kép","2–3 csoportkép","studió bérlés igény szerint"]},{title:"Irodai vagy csapatépítő lifestyle fotók",description:"egy galéria ami bemutatja a csapatot akcióban tükrözve a céges kultúrát",price:"129.000. Ft / fél nap",features:["5-100 db magas minőségű kép"]}], studioHeading: "Budapesti studiónk", studioIntro: "Az Aether Art Space stúdió egyszerre professzionális és barátságos környezet, amely tökéletes helyszín bármilyen méretű céges fotózáshoz. Tudjuk, hogy a kényelmes légkör segít abban, hogy mindenki magabiztosan és felszabadultan álljon a kamera elé, ezért olyan teret alakítottunk ki, amely egyszerre hatékony és kellemes élményt nyújt.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, hátterek és fotós eszközök", "Kényelem mindenekelőtt – hangulatos váró, ahol a csapatok pihenhetnek a fotózás előtt", "Smink- és styling sarok – külön sminkasztal jó megvilágítással az előkészületekhez", "Kávé és frissítők – mert egy nagyszerű fotózás gyakran egy jó kávéval kezdődik", "Tágas és rugalmas tér – egyaránt ideális egyéni és nagyobb csoportos fotózásokhoz"], studioTail: "Akár vezetői portrékat, akár teljes céges arculati fotózást foglal, stúdiónk elejétől a végéig gördülékeny élményt biztosít. Ez egy olyan hely, ahol a csapatok jól érzik magukat, és ahol minden részlet a kiváló minőségű eredményekhez van optimalizálva.", approachHeading: "Filozófiánk", approach: "Fotósaink az alkotói látásmódot ötvözik a professzionális precizitással. Mobil stúdiófelszerelésünket közvetlenül az Ön irodájába visszük, vagy szívesen látjuk csapatát inspiráló stúdiónkban. A világításra, a kompozícióra és az utómunkára helyezett hangsúly révén minden elkészült kép magabiztosságot és hitelességet sugároz.", clients: "Klienseink", faqHeading: "GYIK", faq: [["Le tudjátok fotózni az egész csapatot?", "Igen. Kisebb csapatokat, vezetői csoportokat és nagyobb céges csapatokat is tudunk fotózni. Nagyobb létszám esetén előre megtervezzük az időbeosztást, hogy a folyamat hatékony legyen."], ["Ki tudtok jönni az irodánkba?", "Igen, a projekt jellegétől függően. A céges fotózás történhet budapesti stúdiónkban, vagy akár nálatok, az irodában is, ha ez kényelmesebb a csapatnak."], ["Lehet minden munkatársról egységes stílusú portré?", "Igen. Egységes világítással, háttérrel, képkivágással és utómunkával dolgozunk, hogy a végső portrék jól működjenek együtt a weboldalatokon, LinkedInen vagy belső céges anyagokban."], ["Hogyan készüljenek a munkatársak a fotózásra?", "Letisztult, egyszerű ruhákat javaslunk, amelyek illenek a cég arculatához. A fotózás előtt tudunk alapvető tanácsot adni ruhákról, színekről és arról, mit érdemes elkerülni."], ["Tudtok képeket adni LinkedInre és weboldalra is?", "Igen. A végleges képeket olyan formátumban tudjuk átadni, hogy LinkedInen, céges weboldalon, sajtóanyagokban és belső profilokban is használhatók legyenek."]] }
  },
  fitness: {
    en: { hero: "fitness and yoga photoshoots for personal trainers, athletes and sport enthusiasts", intro: ["At Aether Art Space, we specialize in professional fitness and yoga photography that captures strength, movement, balance, and authenticity. We work with athletes, personal trainers, yoga instructors, studios, and dedicated practitioners to create images for both professional and personal use.", "Our work includes athlete and physique portraits, personal trainer and yoga instructor branding images, studio content, and dynamic lifestyle photography. Many clients book sessions for personal projects, progress documentation, or meaningful personal portraits, not just marketing. The focus is on clean, high-quality visuals that highlight correct form, natural movement, and individual identity."], packageHeading: "Our Fitness & Yoga Photography Packages", packageLead: "studio rent price included in all packages", audienceHeading: "Who is this photoshoot for?", audienceIntro: "Fitness and yoga photography can serve different goals: branding, coaching, portfolio building, social media, or documenting personal progress. Choose the direction that fits you best, and we’ll shape the shoot around it.", audience: [["Personal milestones", "Photos to document your current shape, progress, transformation, or a meaningful chapter in your life."], ["Personal trainers", "Clean, professional images for websites, coaching profiles, ads, and social media."], ["Yoga & pilates instructors", "Calm, elegant photos that show movement, flexibility, alignment, and teaching style."], ["Athletes & competitors", "Strong portraits that highlight discipline, physique, power, and performance."], ["Wellness & lifestyle brands", "Natural, polished content for campaigns, websites, launches, and visual identity."]], packages: [{title:"Small Fitness Photoshoot Package",description:"try out fitness photography with a couple of strong pictures",price:"39.000. HUF",features:["studio rent included","6 magazine quality photographs","single outfit","single studio setting","single model"]},{title:"Medium Fitness Photoshoot Package",description:"a good choice for a standard fitness photoshoot with a mix of pictures",price:"59.000. HUF",features:["studio rent included","15 magazine quality photographs","up to 3 outfits","up to 3 studio settings","1-2 models"]},{title:"Large Fitness Photoshoot Package",description:"creative, powerful pictures, crazy concepts or just lots of pictures",price:"79.000. HUF",features:["studio rent included","21 magazine quality photographs","up to 3 outfits","up to 3 studio settings","from a single model to groups"]}], upgradesHeading: "upgrade your shoot", upgradesSubheading: "use our entire creative team", upgradesIntro: "save the hassle and book everything in one go", studioHeading: "our Budapest photo studio", studioIntro: "The Aether Art Space studio is designed to be both professional and energizing, making it the perfect setting for fitness photoshoots of any kind. We know that the right environment helps athletes, trainers, and fitness brands look and perform their best in front of the camera, so we’ve created a space that supports both strength and style.", studioBullets: ["Professional Setup – equipped with high-end lighting, dynamic backdrops, and gear to capture movement and definition", "Comfort First – a welcoming lounge area where clients can prepare and recharge before their session", "Makeup & Styling Station – a dedicated desk with good lighting for grooming, touch-ups, and sweat-proof looks", "Coffee & Refreshments – because peak performance deserves proper fuel and hydration", "Spacious & Flexible – designed to accommodate individuals, fitness duos, or full teams with ease"], studioTail: "Whether you’re booking athlete portraits, personal trainer branding photos, or a full fitness campaign, our studio ensures a smooth experience from start to finish. It’s a space where you can showcase power, energy, and authenticity — with every detail optimized for high-quality results." },
    hu: { hero: "sport és jóga fotók személyi edzőknek, atlétáknak és a sport szenvedélyeseinek", intro: ["Az Aether Art Space-nél professzionális fitness és jóga fotózásra specializálódtunk, amely az erőt, a mozgást, az egyensúlyt és a hitelességet ragadja meg. Sportolókkal, személyi edzőkkel, jógaoktatókkal, stúdiókkal és elkötelezett gyakorlókkal dolgozunk együtt, hogy képeket készítsünk professzionális és személyes felhasználásra egyaránt.", "Munkáink közé tartoznak sportolói és fizikum portrék, személyi edzői és jógaoktatói branding fotók, stúdió tartalmak, valamint dinamikus lifestyle képek. Sok ügyfelünk személyes projektekhez, fejlődés dokumentálásához vagy jelentőségteljes portrékhoz foglal fotózást, nem kizárólag marketing célból. A fókusz a letisztult, magas minőségű vizuális anyagokon van, amelyek kiemelik a helyes testtartást, a természetes mozgást és az egyéni karaktert."], packageHeading: "Fitness és Jóga Fotózás Csomagjaink", packageLead: "minden csomag tartalmazza a studióbérlést is", audienceHeading: "Kinek ajánljuk ezt a fotózást?", audienceIntro: "A fitness és jóga fotózás többféle célt szolgálhat: személyes márkaépítést, edzői vagy oktatói profil frissítését, portfólióépítést, social media tartalmakat vagy egy személyes fejlődési szakasz megörökítését. Válaszd ki, melyik irány áll hozzád a legközelebb, és a fotózást ehhez igazítjuk.", audience: [["Személyes mérföldkövek", "Fotók a jelenlegi formád, fejlődésed, átalakulásod vagy életed egy fontos fejezetének megörökítéséhez."], ["Személyi edzők", "Letisztult, professzionális képek weboldalhoz, edzői profilhoz, hirdetésekhez és közösségi médiához."], ["Jóga- és pilatesoktatók", "Nyugodt, elegáns képek, amelyek megmutatják a mozgást, a rugalmasságot, a helyes testtartást és az oktatói stílust."], ["Sportolók és versenyzők", "Erőteljes portrék, amelyek kiemelik a fegyelmet, a fizikumot, az erőt és a teljesítményt."], ["Wellness- és lifestyle márkák", "Természetes, igényes tartalom kampányokhoz, weboldalhoz, induláshoz és vizuális arculathoz."]], packages: [{title:"Kicsi Fitness Fotózás Csomag",description:"próbáld ki a fitness fotózást pár erős képpel",price:"39.000. HUF",features:["stúdióbérleti díjat tartalmazza","6 magazin minőségű fénykép","1 outfit","1 stúdió beállítás","1 modell"]},{title:"Közepes Fitness Fotózás Csomag",description:"jó választás egy standard fitness fotózáshoz különböző képekkel",price:"59.000. HUF",features:["stúdióbérleti díjat tartalmazza","15 magazin minőségű fénykép","akár 3 outfit","akár 3 stúdió beállítás","1-2 modell"]},{title:"Nagy Fitness Fotózás Csomag",description:"kreatív, látványos képek, bonyolult koncepciók vagy csak sok kép!",price:"79.000. HUF",features:["stúdióbérleti díjat tartalmazza","21 magazin minőségű fénykép","akár 3 outfit","akár 3 stúdió beállítás","1 modelltől akár csoportokig"]}], upgradesHeading: "kiegészítő szolgáltatások", upgradesSubheading: "vedd igénybe teljes kreatív csapatunkat", upgradesIntro: "foglalj le mindent egyszerre fotózásodhoz", studioHeading: "Budapesti studiónk", studioIntro: "Az Aether Art Space stúdió egyszerre professzionális és inspiráló környezet, amely tökéletes helyszín bármilyen fitness fotózáshoz. Tudjuk, hogy a megfelelő légkör segíti a sportolókat, edzőket és fitneszmárkákat abban, hogy a legjobb formájukat hozzák a kamera előtt, ezért olyan teret alakítottunk ki, amely támogatja az erőt és a stílust egyaránt.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, dinamikus hátterek és eszközök a mozgás és az izmok kiemeléséhez", "Kényelem mindenekelőtt – barátságos lounge rész, ahol az ügyfelek felkészülhetnek és feltöltődhetnek a fotózás előtt", "Smink- és styling sarok – külön sminkasztal jó megvilágítással az ápoltsághoz, igazításokhoz és izzadságálló megjelenéshez", "Kávé és frissítők – mert a csúcsformához hozzátartozik a megfelelő energia és hidratálás", "Tágas és rugalmas tér – egyaránt ideális egyéni sportolók, páros fotózások vagy nagyobb csapatok számára"], studioTail: "Akár sportolói portrékat, személyi edzői arculati fotókat, akár egy teljes fitness kampányt szeretne készíteni, stúdiónk elejétől a végéig gördülékeny élményt biztosít. Ez az a hely, ahol az erő, az energia és a hitelesség kerül középpontba – minden részlet a kiemelkedő minőségű eredményekhez van optimalizálva." }
  }
};

serviceContent.corporate.en.packages[4].price = "129.000. HUF / half day";

// German service copy is kept explicit so German routes never inherit English text.
serviceContent.commercial.de = { hero: "Beauftrage unsere professionellen Fotograf:innen für dein Werbeprojekt", intro: ["Bei Aether Art Space erstellen wir hochwertige Werbefotografie in Budapest, die Marken sichtbar macht und ihre Geschichte überzeugend erzählt. Unser Kreativteam produziert sorgfältig ausgearbeitete Bilder für Marketing, Werbung und Branding.", "Wir fotografieren Produkteinführungen, Unternehmenskampagnen und Social-Media-Inhalte – Studioqualität, die Aufmerksamkeit gewinnt und Vertrauen schafft."], servicesHeading: "Unsere Werbefotografie", servicesLead: "Wir bieten Unternehmen und Kreativprofis unter anderem:", services: [["Werbekampagnen", "Ausdrucksstarke Bilder für Plakate, Print- und Digitalkampagnen."], ["Lifestyle- und Brandingfotografie", "Visuelles Storytelling, das deine Produkte und Leistungen in Aktion zeigt."], ["Businessfotografie", "Führungs-, Team- und Büroaufnahmen für einen starken Markenauftritt."], ["Produktfotografie", "Klare, detailreiche Bilder für Onlineshops, Kataloge und Werbung."], ["Social-Media-Content", "Aufmerksamkeitsstarke Visuals für Instagram, LinkedIn und Facebook."]], servicesTail: "Jedes Projekt richten wir an deiner Markenidentität und visuellen Strategie aus.", offer: "Frag per E-Mail nach einem Angebot: photostudio.aether@gmail.com", clients: "Unsere Kund:innen" };
serviceContent.portrait.de = { hero: "Business-, Casual- und künstlerische Porträts für private oder gewerbliche Zwecke", intro: ["Bei Aether Art Space entstehen professionelle Porträts, die Persönlichkeit, Stil und Selbstvertrauen zeigen. Ob Businessporträt, lockere Bilder, Dating-Profilfotos oder kreative Aufnahmen: Wir schaffen hochwertige Bilder, die zu dir passen."], packageHeading: "Porträt-Fotoshooting-Pakete", packageLead: "Studio-Miete in allen Paketen enthalten", firstTimers: "Auch ohne Erfahrung willkommen!", studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Unser Studio verbindet professionelle Ausstattung mit einer entspannten Atmosphäre – ideal für jede Art von Porträtshooting.", studioBullets: ["Professionelles Setup mit hochwertigem Licht, vielseitigen Hintergründen und kreativen Sets", "Privater Lounge-Bereich zum Ankommen und Vorbereiten", "Make-up- und Stylingplatz mit perfektem Licht", "Kaffee und Erfrischungen", "Viel Platz für Business-, Lifestyle- und kreative Porträts"], studioTail: "Von Businessporträts bis zu persönlichen Bildern begleiten wir dich entspannt und professionell durch das gesamte Shooting." };
serviceContent.fitness.de = { hero: "Fitness- und Yogashootings für Personal Trainer:innen, Athlet:innen und Sportbegeisterte", intro: ["Bei Aether Art Space fotografieren wir Kraft, Bewegung, Balance und Authentizität. Wir arbeiten mit Athlet:innen, Personal Trainer:innen, Yoga-Lehrenden und Studios an professionellen und persönlichen Bildern.", "Ob Sportlerporträts, Personal-Branding, Studio-Content oder dynamische Lifestylebilder: Der Fokus liegt auf sauberer, hochwertiger Bildsprache und natürlicher Bewegung."], packageHeading: "Unsere Fitness- und Yoga-Pakete", packageLead: "Studio-Miete in allen Paketen enthalten", audienceHeading: "Für wen ist das Shooting geeignet?", audienceIntro: "Fitness- und Yogafotografie kann Branding, Coaching, Portfolio, Social Media oder persönliche Entwicklung dokumentieren. Wir richten das Shooting an deinem Ziel aus.", audience: [["Persönliche Meilensteine", "Bilder, die deine aktuelle Form, Entwicklung oder Transformation festhalten."], ["Personal Trainer:innen", "Professionelle Bilder für Website, Coachingprofile, Anzeigen und Social Media."], ["Yoga- und Pilates-Lehrende", "Ruhige, elegante Bilder von Bewegung, Flexibilität und Haltung."], ["Athlet:innen und Wettkämpfer:innen", "Starke Porträts, die Disziplin, Körper und Leistung zeigen."], ["Wellness- und Lifestyle-Marken", "Natürliches, hochwertiges Bildmaterial für Kampagnen und Markenauftritte."]], packages: [{ title: "Kleines Fitness-Fotoshooting", description: "Ein kompakter Einstieg mit einigen starken Bildern", price: "39.000 HUF", features: ["Studio-Miete inklusive", "6 magazinreife Fotos", "ein Outfit", "ein Set", "ein Model"] }, { title: "Mittleres Fitness-Fotoshooting", description: "Eine vielseitige Serie für dein Fitnessprojekt", price: "59.000 HUF", features: ["Studio-Miete inklusive", "15 magazinreife Fotos", "bis zu 3 Outfits", "bis zu 3 Sets", "1–2 Models"] }, { title: "Großes Fitness-Fotoshooting", description: "Für kreative Konzepte und umfangreiche Bildserien", price: "79.000 HUF", features: ["Studio-Miete inklusive", "21 magazinreife Fotos", "bis zu 3 Outfits", "bis zu 3 Sets", "ein Model bis zur Gruppe"] }], upgradesHeading: "Dein Shooting erweitern", upgradesSubheading: "Buche unser komplettes Kreativteam", upgradesIntro: "Alles bequem in einem Schritt buchen", studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Unser Studio bietet die professionelle, energiegeladene Umgebung, die Fitness- und Sportproduktionen brauchen.", studioBullets: ["Hochwertiges Licht und dynamische Hintergründe", "Entspannter Lounge-Bereich", "Make-up- und Stylingplatz", "Kaffee und Erfrischungen", "Viel Platz für Einzelpersonen, Duos und Teams"], studioTail: "Ob Athlet:innenporträts, Personal-Branding oder Kampagne: Wir schaffen einen reibungslosen Ablauf und Bilder mit Kraft und Charakter." };
serviceContent.corporate.de = { hero: "Businessporträts in Budapest für Einzelpersonen, Teams und Unternehmen", intro: ["Bei Aether Art Space entstehen professionelle Businessbilder, die dein Unternehmen überzeugend repräsentieren – von Executive-Porträts bis zu Team- und Brandingaufnahmen."], whatHeading: "Was wir für dein Unternehmen erstellen", whatIntro: "Wir klären zunächst Personenzahl, Verwendungszweck und Ort des Shootings. Danach werden die ausgewählten Bilder einheitlich bearbeitet und für Website, LinkedIn, Presse oder interne Profile geliefert.", services: ["LinkedIn- und CV-Porträts", "Executive-, Leadership- und Gründerporträts", "Teamfotos", "Büro- und Lifestylebilder", "Website- und Über-uns-Bilder", "Event- und Teambuildingfotografie"], sections: [["Businessporträts und Teamfotos", "Wir erstellen einen konsistenten, professionellen Auftritt für LinkedIn, Websites, Presse und Employer Branding."], ["Für kleine Teams und große Unternehmen", "Ob Gründerteam, neue Mitarbeitende oder kompletter Fototag: Wir planen das Shooting passend zu Teamgröße und Zeitplan – im Studio oder vor Ort."], ["Einheitlicher Look für alle", "Licht, Hintergrund, Bildausschnitt und Retusche werden abgestimmt, damit alle Porträts zusammenpassen."]], packageHeading: "Unsere Businessfotografie-Pakete", packageLead: "passend zu deinem Bedarf und deiner Unternehmensgröße", packages: [{ title: "Executive-Porträt-Paket", description: "Ausdrucksstarke Porträts passend zu deiner Marke", price: "ab 49.000 HUF / Person", features: ["5 magazinreife Fotos pro Person", "Studio-Miete nach Bedarf"] }, { title: "Kleines Unternehmen", description: "Ideal für 2–10 Personen", price: "ab 89.000 HUF", features: ["Hochwertiges Foto pro Person", "2–3 Gruppenfotos", "Studio-Miete nach Bedarf"] }, { title: "Mittleres Unternehmen", description: "Ideal für 10–40 Personen", price: "ab 159.000 HUF", features: ["Hochwertiges Foto pro Person", "2–3 Gruppenfotos", "Studio-Miete nach Bedarf"] }, { title: "Großes Unternehmen", description: "Ideal für mehr als 40 Personen", price: "Angebot auf Anfrage", features: ["Hochwertiges Foto pro Person", "2–3 Gruppenfotos", "Studio-Miete nach Bedarf"] }, { title: "Büro- und Lifestylebilder", description: "Eine Galerie, die Unternehmenskultur und Arbeitsplatz zeigt", price: "129.000 HUF / halber Tag", features: ["50–100 bearbeitete Fotos vor Ort"] }], studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Unser Studio ist professionell, freundlich und für Businessproduktionen jeder Größe geeignet.", studioBullets: ["Hochwertige Beleuchtung und Fotoequipment", "Gemütlicher Wartebereich", "Make-up- und Stylingplatz", "Kaffee und Erfrischungen", "Flexibler Raum für Einzelpersonen und Gruppen"], studioTail: "Vom Executive-Porträt bis zum kompletten Brandingtag sorgen wir für einen effizienten, angenehmen Ablauf.", approachHeading: "Unser Ansatz", approach: "Wir verbinden kreative Bildsprache mit professioneller Präzision – im Studio oder mit mobilem Setup bei dir vor Ort.", clients: "Unsere Kund:innen", faqHeading: "FAQ", faq: [["Könnt ihr unser gesamtes Team fotografieren?", "Ja. Wir fotografieren kleine Teams ebenso wie größere Gruppen und planen den Zeitablauf im Voraus."], ["Kommt ihr in unser Büro?", "Ja, je nach Projekt kann das Shooting bei euch oder in unserem Studio stattfinden."], ["Können alle Porträts im gleichen Stil entstehen?", "Ja. Wir stimmen Licht, Hintergrund, Ausschnitt und Bearbeitung aufeinander ab."], ["Wie sollen sich Mitarbeitende vorbereiten?", "Am besten mit sauberer, schlichter Kleidung, die zu eurem Markenauftritt passt."], ["Liefert ihr Bilder für LinkedIn und Websites?", "Ja, die finalen Bilder werden in passenden Formaten geliefert."]] };

export const specialImages = {
  glamour: [["glamour-01.jpg", 666, 999], ["glamour-02.jpg", 666, 999], ["glamour-03.jpg", 3923, 4904], ["glamour-04.jpg", 4274, 5343], ["glamour-05.jpg", 1500, 1000], ["glamour-06.jpg", 4191, 5240], ["glamour-07.jpg", 3505, 4381], ["glamour-08.jpg", 1000, 1500], ["glamour-09.jpg", 1000, 1500], ["glamour-10.jpg", 1000, 1500], ["glamour-11.jpg", 1500, 1000], ["glamour-12.jpg", 1500, 1000], ["glamour-13.jpg", 2400, 1600], ["glamour-14.jpg", 1600, 2400]].map(([name, width, height]) => serviceImage(name, width, height, "glamour and boudoir photography in Budapest")).concat(recoveredGlamourImages),
  models: [
    serviceImage("model-digital-01.jpg", 1000, 1500, "model digitals in Budapest"),
    serviceImage("model-digital-02.jpg", 1000, 1500, "model digitals in Budapest"),
    serviceImage("model-digital-03.jpg", 1000, 1500, "model digitals in Budapest"),
    serviceImage("model-digital-04.jpg", 1000, 1500, "model digitals in Budapest"),
    serviceImage("model-digital-05.jpg", 1000, 1500, "model digitals in Budapest"),
    serviceImage("model-digital-06.jpg", 2476, 3714, "Nome model digitals in Budapest"),
    serviceImage("model-digital-07.jpg", 3934, 5901, "Nome model digitals in Budapest"),
    serviceImage("model-digital-08.jpg", 3506, 5259, "Nome model digitals in Budapest"),
    serviceImage("model-digital-09.jpg", 4000, 6000, "Dalma Sofiyah model digitals in Budapest"),
    serviceImage("model-digital-10.jpg", 1000, 1500, "model portfolio photography in Budapest"),
    serviceImage("model-digital-11.jpg", 1000, 1500, "model portfolio photography in Budapest"),
    serviceImage("model-digital-12.jpg", 4000, 6000, "Panna model digitals in Budapest"),
    serviceImage("model-digital-13.jpg", 4000, 6000, "model portfolio photography in Budapest")
  ],
  modelCard: serviceImage("model-card.png", 324, 459, "digital model card"),
  pet: [
    serviceImage("pet-01.jpg", 1333, 2000, "brown dog sitting in a yellow wildflower meadow"),
    serviceImage("pet-02.jpg", 1333, 2000, "small shaggy dog posing in a yellow flower meadow"),
    serviceImage("pet-03.jpg", 1333, 2000, "couple posing with their dog in a flower meadow"),
    serviceImage("pet-04.jpg", 1333, 2000, "close-up portrait of a black and white dog"),
    serviceImage("pet-05.jpg", 1333, 2000, "woman posing with her dog in a studio"),
    serviceImage("pet-06.jpg", 1333, 2000, "white and black dog running across a park lawn"),
    serviceImage("pet-07.jpg", 1333, 2000, "woman walking with her dog on a city street"),
    serviceImage("pet-08.jpg", 1333, 2000, "Dalmatian and tabby cat posing together"),
    serviceImage("pet-09.jpg", 1333, 2000, "woman holding a small dog outdoors"),
    serviceImage("pet-10.jpg", 1333, 2000, "small dog portrait against a dark studio background"),
    serviceImage("pet-11.jpg", 1600, 2000, "woman holding a small dog in a dark studio"),
    ...recoveredPetImages
  ],
  id: [serviceImage("id-photo.jpg", 1000, 1002, "ID photo"), serviceImage("id-gallery-01.jpg", 3112, 3833, "portrait at aether art space"), serviceImage("id-gallery-02.jpg", 1338, 1648, "portrait at aether art space"), serviceImage("id-gallery-03.jpg", 5750, 3432, "portrait at aether art space")]
};

export const modelDigitalsGuideContent = {
  en: {
    hero: "A practical guide to arriving prepared, comfortable and ready for clean, agency-standard digitals.",
    intro: ["Model digitals, also called model polaroids, are clean, natural images used by agencies, casting teams and clients to understand your current appearance. They usually include a headshot, profile, three-quarter and full-body images. The goal is not a heavily styled editorial look, but a clear and confident presentation of you."],
    faceCard: ["What is a face card?", "A face card is a compact digital PDF that brings your key model information together. It usually includes four selected photos, your measurements and the details an agency or client needs when considering you for a job."],
    sections: [
      ["What should you wear?", "Bring simple, fitted clothes in neutral colours. Pack a black or white fitted top, plain jeans or trousers, clean shoes and simple underwear that will not show under your clothes. If an agency or casting brief requires underwear or a specific undergarment, bring that as well. Avoid large logos, busy patterns, oversized pieces and anything that distracts from your face or proportions. Bring one or two extra options so we can choose what works best on camera."],
      ["Hair, makeup, nails and accessories", "Keep your hair close to its everyday, natural appearance and bring a brush or comb for quick adjustments. Light or no makeup is usually best; agencies need to see your real features and skin. Keep nails clean and simple, and leave large jewellery, hats and statement accessories at home unless an agency has specifically requested them."],
      ["Skin and body preparation", "Use your normal skincare routine and avoid introducing new products immediately before the shoot. If possible, avoid strong exfoliation, waxing, spray tanning and sun exposure in the days before your appointment. Try not to arrive with visible tan lines or irritated skin. Drink water, eat normally and prioritise sleep the night before."],
      ["What should you bring?", "Bring the clothing options above, clean shoes, basic hair tools, your measurements and any agency or casting brief you have received. If you have current digitals or a reference from an agency, show it to the photographer so we can follow the required format. A small bag is enough; the studio has space for you to prepare comfortably."],
      ["Check the requirements first", "Different agencies may request specific backgrounds, image formats, poses, measurements or clothing. Read their instructions before the shoot and bring them with you. If there is a deadline, tell us when booking so the session and delivery plan can be organised around it."],
      ["What happens during the shoot?", "We start by checking the brief, outfits and measurements. Then we guide you through relaxed standing, seated, profile and full-body positions. You do not need professional modelling experience or a long list of poses. We keep the lighting and direction clean so the final images are easy for agencies and clients to use."],
    ],
    ctaHeading: "Ready to update your digitals?",
    ctaCopy: "Book a model polaroids and digitals session in our Budapest studio, or contact us if you are unsure which package fits your needs."
  },
  hu: {
    hero: "Egyszerű útmutató ahhoz, hogy felkészülten, kényelmesen és készen érkezz a letisztult, ügynökségi szintű digitals fotózásra.",
    intro: ["A modell digitals, más néven modell polaroidok, letisztult és természetes képek, amelyeket ügynökségek, castingok és ügyfelek használnak az aktuális megjelenésed megismerésére. Általában készül portré, profil-, háromnegyedes és egész alakos kép. A cél nem egy erősen stylingolt editorial sorozat, hanem egy magabiztos és jól használható bemutatkozás."],
    faceCard: ["Mi az a face card?", "A face card egy tömör, digitális PDF, amely egy helyen tartalmazza a legfontosabb modell-információidat. Általában négy kiválasztott fotót, a méreteidet és azokat az adatokat tartalmazza, amelyekre egy ügynökségnek vagy ügyfélnek szüksége lehet egy munka mérlegeléséhez."],
    sections: [
      ["Mit érdemes viselni?", "Hozz egyszerű, testhezálló ruhákat semleges színekben. Jó választás egy fekete vagy fehér felső, egyszerű farmer vagy nadrág, tiszta cipő és olyan fehérnemű, amely nem látszik át a ruhán. Ha az ügynökség vagy a casting brief fehérneműt, illetve egy konkrét alsóneműt kér, azt is hozd magaddal. Kerüld a nagy logókat, feltűnő mintákat, túl bő ruhákat és mindent, ami elvonja a figyelmet az arcodról vagy az alakodról. Hozz egy-két extra lehetőséget is, hogy kiválaszthassuk, mi mutat a legjobban kamerán."],
      ["Haj, smink, körmök és kiegészítők", "A hajad maradjon közel a természetes, hétköznapi megjelenésedhez, és hozz fésűt vagy hajkefét az apró igazításokhoz. Általában a kevés vagy semmilyen smink a legjobb, mert az ügynökségeknek a valódi arcodat és bőrödet kell látniuk. A körmöd legyen tiszta és egyszerű, a nagy ékszereket, kalapokat és feltűnő kiegészítőket pedig hagyd otthon, hacsak egy ügynökség külön nem kérte őket."],
      ["Bőr- és testápolás a fotózás előtt", "Maradj a megszokott bőrápolási rutinodnál, és közvetlenül a fotózás előtt ne próbálj ki új termékeket. Ha lehet, a megelőző napokban kerüld az erős hámlasztást, gyantázást, spray tan kezelést és a túl sok napozást. Próbálj meg látható barnulási csíkok és irritált bőr nélkül érkezni. Igyál vizet, egyél rendesen, és aludd ki magad előző este."],
      ["Mit hozz magaddal?", "Hozd a fenti ruhákat, tiszta cipőt, alapvető hajformázó eszközt, a méreteidet és minden ügynökségi vagy casting briefet, amit kaptál. Ha vannak friss digitals képeid vagy ügynökségi mintáid, mutasd meg őket a fotósnak, hogy a kért formátumhoz igazodhassunk. Egy kisebb táska elég; a stúdióban kényelmesen fel tudsz készülni."],
      ["Ellenőrizd előre az elvárásokat", "Az egyes ügynökségek különböző hátteret, képméretet, formátumot, pózokat, méreteket vagy ruházatot kérhetnek. A fotózás előtt olvasd el az instrukcióikat, és hozd el őket magaddal. Ha határidőre van szükséged, foglaláskor jelezd, hogy a fotózás és az átadás ehhez igazodhasson."],
      ["Mi történik a fotózáson?", "Először átbeszéljük a briefet, a ruhákat és a méreteidet. Ezután végigvezetünk a nyugodt álló, ülő, profil- és egész alakos beállításokon. Nem kell profi modellnek lenned, és hosszú pózlistát sem kell ismerned. A világítást és az instrukciókat letisztultan tartjuk, hogy a képeket az ügynökségek és ügyfelek könnyen használhassák."],
    ],
    ctaHeading: "Frissítenéd a digitals képeidet?",
    ctaCopy: "Foglalj modell polaroid és digitals fotózást budapesti stúdiónkban, vagy írj nekünk, ha nem tudod, melyik csomag illik hozzád."
  },
  de: {
    hero: "Ein praktischer Leitfaden, damit du vorbereitet, entspannt und bereit für klare, agenturtaugliche Digitals ankommst.",
    intro: ["Model-Digitals, auch Model-Polaroids genannt, sind klare, natürliche Bilder für Agenturen, Castings und Kund:innen. Sie zeigen meist Porträt, Profil, Dreiviertelansicht und Ganzkörper. Es geht nicht um ein stark gestyltes Editorial, sondern um eine selbstbewusste und gut verwendbare Vorstellung deiner Person."],
    faceCard: ["Was ist eine Face Card?", "Eine Face Card ist ein kompaktes digitales PDF mit den wichtigsten Model-Informationen. Sie enthält meist vier ausgewählte Fotos, deine Maße und die Angaben, die eine Agentur oder ein:e Kund:in für eine Buchungsentscheidung braucht."],
    sections: [
      ["Was solltest du anziehen?", "Bring schlichte, körpernahe Kleidung in neutralen Farben mit: ein schwarzes oder weißes Oberteil, eine einfache Jeans oder Hose, saubere Schuhe und unauffällige Unterwäsche. Wenn die Agentur oder das Casting bestimmte Unterwäsche verlangt, bringe diese ebenfalls mit. Vermeide große Logos, auffällige Muster, sehr weite Kleidung und alles, was von Gesicht oder Proportionen ablenkt. Zwei zusätzliche Optionen helfen uns, den besten Look für die Kamera auszuwählen."],
      ["Haare, Make-up, Nägel und Accessoires", "Deine Haare sollten möglichst natürlich aussehen; bring eine Bürste oder einen Kamm für kleine Anpassungen mit. Wenig oder kein Make-up ist meistens ideal, damit Agenturen dein echtes Gesicht und deine Haut sehen. Halte die Nägel sauber und schlicht und lass auffälligen Schmuck, Hüte und große Accessoires zu Hause, sofern sie nicht ausdrücklich verlangt werden."],
      ["Haut- und Körperpflege", "Bleib bei deiner gewohnten Hautpflege und probiere kurz vor dem Shooting keine neuen Produkte aus. Vermeide nach Möglichkeit in den Tagen davor starkes Peeling, Waxing, Spray-Tan und intensive Sonne. Komm möglichst ohne sichtbare Bräunungsstreifen oder gereizte Haut. Trink Wasser, iss normal und schlafe in der Nacht davor ausreichend."],
      ["Was solltest du mitbringen?", "Bring die oben genannten Kleidungsstücke, saubere Schuhe, einfache Haar-Tools, deine Maße und jedes Agentur- oder Casting-Briefing mit. Wenn du aktuelle Digitals oder eine Referenz der Agentur hast, zeig sie dem Fotografen, damit wir das gewünschte Format einhalten können. Eine kleine Tasche reicht; im Studio kannst du dich bequem vorbereiten."],
      ["Prüfe die Anforderungen vorher", "Agenturen können unterschiedliche Hintergründe, Dateiformate, Posen, Maße oder Kleidung verlangen. Lies die Anweisungen vor dem Shooting und bring sie mit. Wenn du die Bilder bis zu einem bestimmten Termin brauchst, sag uns das bei der Buchung, damit Ablauf und Übergabe dazu passen."],
      ["Was passiert beim Shooting?", "Wir prüfen zuerst Briefing, Outfits und Maße. Danach führen wir dich durch entspannte stehende, sitzende, Profil- und Ganzkörperposen. Du brauchst keine Modelerfahrung und musst keine lange Posenliste kennen. Licht und Anleitung bleiben klar und reduziert, damit Agenturen und Kund:innen die Bilder leicht verwenden können."],
    ],
    ctaHeading: "Bereit für neue Digitals?",
    ctaCopy: "Buche ein Model-Polaroids- und Digitals-Shooting in unserem Budapester Studio oder schreib uns, wenn du unsicher bist, welches Paket zu dir passt."
  }
};

export const specialContent = {
  glamour: {
    en: { hero: "beautiful and enchanting pictures for personal or commercial use", intro: ["At Aether Art Space, we specialize in professional glamour, boudoir, and fine art photography that celebrates beauty, confidence, and individuality. Whether you’re looking for intimate boudoir portraits, artistic imagery, or elegant glamour photography, we create refined, high-quality visuals that highlight your unique essence and transform your vision into timeless art."], packageHeading: "Our Glamour, Boudoir and Fine Art Packages", packageLead: "studio rent price included in all packages", firstTimers: "First timers are welcome!", sections: [["Who This Photoshoot Is For?", "This session is for anyone who wants elegant, intimate, confidence-led portraits in a private Budapest studio. It can be soft and romantic, bold and sensual, classic glamour, fine art nude, or something more personal. You do not need modelling experience; we guide the whole session."], ["What Happens During the Session?", "We start with a short conversation about the mood, outfits, comfort level, and images you want to create. During the shoot, we guide posing, expression, hand placement, posture, and small details so you never have to “just know what to do.” The goal is a calm, respectful session where the final images feel beautiful and genuinely yours."], ["Privacy and Comfort", "Glamour and boudoir photography is personal, so privacy matters. Sessions take place in a private studio environment, with time to change outfits and adjust the pace. You are always in control of your boundaries, styling, and how sensual or artistic the images should feel."], ["What’s Included?", "Depending on the package, sessions can include studio time, posing guidance, lighting setup, outfit changes, and a selected number of edited images. We can create clean portraits, lingerie-inspired images, fine art nude photographs, or a mix of styles in one session."]], studioHeading: "our Budapest photo studio", studioIntro: "The Aether Art Space studio is designed to be both professional and intimate, creating the perfect atmosphere for glamour, boudoir, and fine art photoshoots. We know that a comfortable, supportive environment helps every client feel confident and beautiful in front of the camera, so we’ve built a space that balances elegance, privacy, and creativity.", studioBullets: ["Professional Setup – equipped with high-end lighting, elegant backdrops, and creative sets designed to highlight beauty and form", "Comfort First – a private, welcoming lounge where you can relax and prepare before your session", "Makeup & Styling Station – a dedicated desk with perfect lighting for touch-ups, hair, and professional makeup", "Coffee & Refreshments – because feeling at ease starts with thoughtful details and warm hospitality", "Spacious & Flexible – designed to accommodate individual portraits, intimate couple sessions, or artistic fine art projects with comfort and ease"], studioTail: "Whether you’re booking a glamour portrait, an empowering boudoir experience, or a fine art nude session, our studio ensures a smooth, supportive experience from start to finish. It’s a safe and inspiring space where you can express yourself freely — with every detail optimized for timeless, high-quality results.", faqHeading: "FAQ", faq: [["Do I need experience in front of the camera?", "No. Most clients are not professional models. I guide you through posing, expression, body positioning and small adjustments throughout the session."], ["Can I decide how sensual the photos are?", "Yes. Before the shoot, we discuss your comfort level, limits, visual style and what should not be included. During the session, I give clear direction and only work with poses and ideas that feel right for you."], ["What should I wear for a glamour or boudoir photoshoot?", "Bring outfits that make you feel confident. We discuss your comfort level and visual style before the shoot."], ["Are the photos private?", "Yes. Your images are private and are not shared publicly without your permission."], ["Are the images retouched?", "Yes. Magazine-quality retouching is already included in our packages."], ["Can I sell the pictures myself?", "Yes. You can use and sell the final images yourself. If you need specific commercial licensing or usage rights, we can discuss that before the shoot."]] },
    hu: { hero: "lenyűgöző képek különböző stílusokban személyre szabva", intro: ["Az Aether Art Space professzionális glamour, boudoir és fine art akt fotózásra specializálódott, amely a szépséget, az önbizalmat és az egyediséget ünnepli. Legyen szó intim boudoir portrékról, művészi képekről vagy elegáns glamour fotózásról, kifinomult, magas minőségű vizuális anyagokat készítünk, amelyek kiemelik az egyedi lényeged és időtálló művészetté alakítják a víziódat."], packageHeading: "Glamour, Boudoir és Művészi Fotózás Csomagjaink", packageLead: "minden csomag tartalmazza a studióbérlést is", firstTimers: "Első alkalmasoknak is!", sections: [["Kinek ajánljuk ezt a fotózást?", "Ez a fotózás azoknak szól, akik elegáns, intim, önbizalmat adó képeket szeretnének egy privát budapesti stúdióban. A hangulat lehet lágy és romantikus, merészebb és érzéki, klasszikus glamour, fine art akt, vagy valami egészen személyes. Nincs szükséged modell tapasztalatra; végig segítünk a fotózás során."], ["Mi történik a fotózás alatt?", "Egy rövid beszélgetéssel kezdünk a hangulatról, ruhákról, komfortszintről és arról, milyen képeket szeretnél létrehozni. A fotózás közben segítünk a pózokban, arckifejezésekben, kéztartásban, testtartásban és az apró részletekben is, így nem kell “magadtól tudnod”, mit csinálj. A cél egy nyugodt, tiszteletteljes fotózás, ahol a végeredmény szép és valóban rólad szól."], ["Privát és biztonságos környezet", "A glamour és boudoir fotózás személyes műfaj, ezért a diszkréció és a komfort kiemelten fontos. A fotózás privát stúdiókörnyezetben zajlik, van idő átöltözni, hangolódni és a saját tempódban haladni. Te döntöd el a határaidat, a stylingot, és azt is, mennyire legyenek érzékiek vagy művésziek a képek."], ["Mit tartalmaz a fotózás?", "A választott csomagtól függően a fotózás tartalmazhat stúdióidőt, pózolási segítséget, világításbeállítást, ruhaváltásokat és meghatározott számú retusált képet. Készíthetünk letisztult portrékat, fehérneműs hangulatú képeket, fine art aktfotókat, vagy több stílus kombinációját egy fotózáson belül."]], studioHeading: "Budapesti studiónk", studioIntro: "Az Aether Art Space stúdió egyszerre professzionális és intim környezetet kínál, amely ideális légkört teremt glamour, boudoir és fine art fotózásokhoz. Tudjuk, hogy a kényelmes és támogató környezet segít abban, hogy mindenki magabiztosan és szépen álljon a kamera elé, ezért olyan teret alakítottunk ki, amelyben az elegancia, a diszkréció és a kreativitás harmóniában van.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, elegáns hátterek és kreatív díszletek, amelyek kiemelik a szépséget és a formát", "Kényelem mindenekelőtt – privát, hangulatos lounge, ahol nyugodtan felkészülhet a fotózás előtt", "Smink- és styling sarok – különálló asztal tökéletes világítással a frissítésekhez, frizurához és profi sminkhez", "Kávé és frissítők – mert a nyugodt, otthonos hangulat a részletekkel kezdődik", "Tágas és rugalmas tér – ideális egyéni portrékhoz, intim páros fotózásokhoz vagy művészi fine art projektekhez"], studioTail: "Akár glamour portréra, egy erőt adó boudoir élményre, vagy egy fine art fotózásra készülsz, stúdiónk elejétől a végéig gördülékeny és támogató élményt biztosít. Ez egy biztonságos és inspiráló tér, ahol szabadon kifejezheted önmagad – minden részlet a maradandó, magas minőségű eredményért van optimalizálva.", faqHeading: "GYIK", faq: [["Szükségem van tapasztalatra a kamera előtt?", "Nem. A legtöbb vendégünk nem profi modell. Végig segítünk a pózokban, arckifejezésekben és mozdulatokban a fotózás során."], ["Én dönthetem el, mennyire legyenek érzékiek a képek?", "Igen. A fotózás a te komfortszintedhez igazodik. A képek lehetnek visszafogottak, elegánsak, romantikusak, érzékiek vagy művészibbek, attól függően, mit szeretnél."], ["Mit érdemes hozni glamour vagy boudoir fotózásra?", "Hozz olyan ruhákat, amelyekben magabiztosnak érzed magad. Segítünk kiválasztani, mi mutat a legjobban képen."], ["Privátak maradnak a képek?", "Igen. A képeid privátak, és nem osztjuk meg őket nyilvánosan az engedélyed nélkül."], ["Retusáljátok a képeket?", "Igen. A csomagok már magazinminőségű retust tartalmaznak."], ["Eladhatom én is a képeket?", "Igen. A végleges képeket saját célra, portfólióhoz vagy kereskedelmi felhasználásra is használhatod és értékesítheted. Ha speciális licencelésre van szükséged, egyeztessünk előre."]] }
  },
  models: {
    en: { hero: "standard model polaroids for beginner models and model portfolio building", intro: ["Model polaroids are the essential first step for anyone starting a professional modeling career. At Aether Art Space, we specialize in creating clean, natural model digitals that meet international agency standards and show your true potential. Our experienced photographers understand exactly what agencies look for and guide you through the process with ease — ensuring your images present you in the best, most authentic way. Whether you’re applying to agencies, refreshing your portfolio, or preparing for castings abroad, we’ll help you make a strong first impression."], sections: [["What’s included in a model polaroids session?", "We create clean, agency-style model digitals that show your face, body proportions, posture, and natural presence. Sessions usually include simple portraits, full-body images, profile shots, and a small set of clean portfolio images if needed."], ["For new and working models", "This session is suitable for new models applying to agencies, actors and performers updating their portfolio, and experienced models who need fresh digitals in Budapest."], ["What to wear for model digitals?", "Bring simple, fitted clothes in neutral colors. A black or white top, jeans, clean shoes, and minimal accessories usually work best. Natural hair and light makeup help agencies see your actual look."], ["Simple posing guidance included", "You do not need to know how to pose. We guide you through relaxed standing, seated, profile, and full-body poses so the final images feel clean, natural, and useful for agencies or casting."], ["Get a Free PDF face-card with every shoot", "This is an industry standard must have. A digital card that you can hand over to clients and agencies, containing 4 photos and your most important measurements."]], packageHeading: "Our Packages for Models and Agencies", packageLead: "model polaroid shoots and combined shoots with portfolio building in Budapest", studioHeading: "our Budapest photo studio", studioIntro: "The Aether Art Space studio is designed to be both professional and inspiring, making it the perfect place to build your model portfolio from beginning to end. We’ve created an environment that combines professionalism, comfort, and creativity — so you can focus entirely on expressing yourself and developing your modeling career.", studioBullets: ["Professional Setup – equipped with high-end lighting, versatile backdrops, and all the tools needed to produce agency-ready images", "Comfort First – a welcoming lounge area where you can relax and prepare before your session", "Makeup & Styling Station – a dedicated space with excellent lighting for professional touch-ups and preparation", "Coffee & Refreshments – because great energy and confidence start with small comforts", "Spacious & Flexible – designed to accommodate solo sessions, test shoots, or full portfolio productions with ease"], studioTail: "Whether you’re just starting your modeling journey or refreshing your portfolio for agency representation, our studio provides a smooth, supportive experience from start to finish — a space where confidence grows and professional portfolios come to life.", faqHeading: "FAQ", faq: [["Are model polaroids and digitals the same thing?", "They are closely related. Model digitals are simple, natural images used by agencies and casting teams. They are often called model polaroids, even though they are now usually shot digitally."], ["Do I need experience as a model?", "No. The session is beginner-friendly. We help with basic posing, angles, and expression so you leave with clean images suitable for agency applications or portfolio updates."], ["Can I use these photos for agency applications?", "Yes. The session is designed to create clean, natural images that show your current look clearly. If an agency has specific requirements, bring them with you and we can follow them."], ["How should I prepare for my model digitals shoot?", "Arrive rested, bring simple fitted clothes in neutral colors, and keep your hair and makeup natural. Bring any specific agency requirements with you."]] },
    hu: { hero: "standard modell polaroid készítés kezdő modelleknek és teljes modell portfólió fotózások", intro: ["A modell polaroidok az első és legfontosabb lépést jelentik mindazok számára, akik professzionális modellkarrierbe szeretnének kezdeni. Az Aether Art Space-ben letisztult, természetes modell digitálokat készítünk, amelyek megfelelnek a nemzetközi ügynökségi elvárásoknak, és valóban megmutatják az egyéniségedet. Tapasztalt fotósaink pontosan tudják, mit keresnek az ügynökségek, és végigvezetnek a folyamaton – így a képeid hitelesen és magabiztosan mutatnak be. Akár ügynökséghez jelentkezel, frissítenéd a portfóliódat, vagy külföldi castingokra készülsz, mi segítünk abban, hogy erős első benyomást kelts."], sections: [["Mit tartalmaz egy modell polaroid / digitals fotózás?", "Tiszta, ügynökségi stílusú modell digitals képeket készítünk, amelyek megmutatják az arcodat, az alakodat, a testtartásodat és a természetes kisugárzásodat. A fotózás általában egyszerű portrékat, egész alakos képeket, profilképeket és igény esetén néhány letisztult portfóliófotót is tartalmaz."], ["Kezdő és tapasztalt modelleknek is", "Ez a fotózás ideális kezdő modelleknek, akik ügynökségekhez szeretnének jelentkezni, színészeknek és előadóknak, akik frissítenék a portfóliójukat, valamint tapasztalt modelleknek, akiknek új digitals képekre van szükségük Budapesten."], ["Mit érdemes viselni a modell digitals fotózáson?", "Hozz egyszerű, testhezálló ruhákat semleges színekben. Egy fekete vagy fehér felső, farmer, letisztult cipő és minimális kiegészítők általában jól működnek. A természetes haj és a visszafogott smink segít abban, hogy az ügynökségek a valódi megjelenésedet lássák."], ["Segítünk a pózolásban", "Nem kell rutinosan pózolnod. Végigvezetünk az egyszerű álló, ülő, profil és egész alakos pózokon, hogy a végeredmény természetes, letisztult és ügynökségek vagy castingok számára is jól használható legyen."], ["Minden fotózáshoz kapsz egy digitális modell-kártyát", "Ez az iparági alapkövetelmény – egy digitális kártya, amit átadhatsz ügyfeleknek és ügynökségeknek. Négy fotót és a legfontosabb méreteidet tartalmazza."]], packageHeading: "Csomagjaink Modelleknek és Ügynökségeknek", packageLead: "modell polaroid fotózások és portfólióépítéssel kombinált fotózások Budapesten", studioHeading: "Budapesti fotóstúdiónk", studioIntro: "Az Aether Art Space stúdiót úgy terveztük, hogy egyszerre legyen professzionális és inspiráló, így tökéletes helyszín a modellportfóliód felépítéséhez az első lépésektől a kész anyagig. Olyan környezetet hoztunk létre, amely ötvözi a profizmust, a kényelmet és a kreativitást, hogy teljes mértékben önmagadra és a modellkarriered fejlesztésére koncentrálhass.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, sokoldalú hátterek és minden eszköz, ami az ügynökségi szintű képek elkészítéséhez szükséges", "Kényelem mindenekelőtt – barátságos lounge rész, ahol nyugodtan felkészülhetsz és ellazulhatsz a fotózás előtt", "Smink- és styling sarok – külön helyiség kiváló világítással profi sminkhez és előkészületekhez", "Kávé és frissítők – mert a jó energia és a magabiztosság apró részleteknél kezdődik", "Tágas és rugalmas tér – egyéni fotózásokhoz, tesztfotókhoz vagy teljes portfólió-produkciókhoz egyaránt ideális"], studioTail: "Akár most indítod a modellkarrieredet, akár frissíteni szeretnéd a portfóliódat egy ügynökségi megjelenéshez, stúdiónk gördülékeny és támogató élményt nyújt az elejétől a végéig – egy hely, ahol növekszik a magabiztosság, és életre kel a profi portfóliód.", faqHeading: "GYIK", faq: [["Ugyanaz a modell polaroid és a digitals?", "Nagyon hasonló fogalmak. A modell digitals egyszerű, természetes képeket jelent, amelyeket ügynökségek és castingok használnak. Ezeket sokszor modell polaroidnak is hívják, még akkor is, ha ma már digitálisan készülnek."], ["Szükségem van modell tapasztalatra?", "Nem. A fotózás kezdőbarát. Segítünk az alap pózokban, szögekben és arckifejezésekben, hogy tiszta, használható képekkel távozz, akár ügynökségi jelentkezéshez, akár portfóliófrissítéshez."], ["Használhatom ezeket a képeket ügynökségi jelentkezéshez?", "Igen. A fotózás célja, hogy letisztult, természetes képek készüljenek rólad, amelyek jól mutatják az aktuális megjelenésedet. Ha egy ügynökség konkrét elvárásokat ad, hozd magaddal, és azokhoz igazodunk."], ["Hogyan készüljek fel a modell digitals fotózásra?", "Érkezz kipihenten, és hozz egyszerű, testhezálló, semleges színű ruhákat, tiszta cipőt és kevés kiegészítőt. Viseld természetesen a hajad, használj kevés vagy semmilyen sminket, és kerüld a friss barnító spray-t vagy bármit, ami megváltoztatja a természetes megjelenésedet. Ha az ügynökségednek konkrét elvárásai vannak, hozd magaddal azokat is."]] }
  },
  pet: {
    en: { hero: "photoshoots about or with your dogs, cats and other pets", intro: ["At Aether Art Space, we believe every pet deserves to be photographed like family. Our Budapest studio offers a calm, comfortable environment where dogs, cats, and other companions can truly shine in front of the camera. With professional lighting, patience, and creativity, we capture your pet’s unique personality — from playful energy to gentle moments — creating timeless portraits you’ll cherish for years."], packageHeading: "Our Pet Photography Packages", packageLead: "book a shoot for your dog, cat or other pet in our studio", studioHeading: "our Budapest photo studio", studioIntro: "At Aether Art Space, we create a relaxed and welcoming environment where your pets feel comfortable and cared for. Our Budapest studio is fully equipped for pet photography — with bowls for fresh water, plenty of space to move around, and professional lighting that brings out every detail of your furry friend. Before or after the session, you can take a short walk in the nearby park to help your pet feel calm and happy, making every photo authentic and full of character.", studioBullets: ["Professional Setup – equipped with high-end lighting, dynamic backdrops, and gear to capture movement and definition", "Comfort First – a welcoming lounge area where clients can prepare and recharge before their session", "Coffee & Refreshments – fresh water for pets and coffee or tea for owners, because both deserve a little treat during the session", "Spacious & Safe – designed to accommodate pets of all sizes comfortably, with enough room for dynamic portraits or playful action shots"], studioTail: "Whether you’re booking a portrait session for your dog, cat, or any beloved companion, our studio ensures a smooth, enjoyable experience from start to finish. It’s a place where your pet’s unique spirit can shine — captured in timeless, high-quality photos you’ll treasure forever." },
    hu: { hero: "fotózások kutyákkal, macskákkal és más házi kedvencekkel", intro: ["Az Aether Art Space-nél hisszük, hogy minden házi kedvenc megérdemli, hogy családtagként legyen lefotózva. Budapesti stúdiónk nyugodt, kényelmes környezetet biztosít, ahol kutyák, macskák és más kis kedvencek is felszabadultan szerepelhetnek a kamera előtt. Professzionális világítással, türelemmel és kreativitással dolgozunk, hogy megörökítsük kedvenced egyedi személyiségét – a játékos energiától a gyengéd pillanatokig – időtálló portrékat készítve, amelyeket örömmel őrzöl meg évekig."], packageHeading: "Kisállat Fotózás Csomagjaink", packageLead: "foglalj fotózást kutyádnak, macskádnak vagy más kis kedvencednek stúdiónkban", studioHeading: "Budapesti studiónk", studioIntro: "Az Aether Art Space-nél nyugodt, barátságos környezetet teremtünk, ahol a házi kedvencek kényelmesen és biztonságban érezhetik magukat. Budapesti stúdiónk teljes mértékben felszerelt háziállat-fotózásokhoz — friss vízzel, tágas térrel a mozgáshoz, valamint professzionális világítással, amely kiemeli kedvenced minden apró részletét. A fotózás előtt vagy után akár sétálhattok is egyet a közeli parkban, hogy kedvenced nyugodt és jókedvű legyen, így a képek természetesek és karakteresek maradnak.", studioBullets: ["Professzionális felszerelés – csúcskategóriás világítással, dinamikus hátterekkel és a mozgás, illetve részletek megörökítésére alkalmas eszközökkel", "Kényelem az első helyen – barátságos pihenősarok, ahol a gazdik és kedvencek is feltöltődhetnek a fotózás előtt", "Kávé és frissítők – friss víz a háziállatoknak, kávé vagy tea a gazdiknak, mert mindkettő megérdemel egy kis kényeztetést a fotózás alatt", "Tágas és biztonságos tér – kényelmes hely kis- és nagytestű állatok számára, elegendő térrel a mozgáshoz, játékos vagy dinamikus felvételekhez"], studioTail: "Akár kutyádról, macskádról vagy más kis kedvencedről szeretnél portrét, stúdiónk biztosítja a zökkenőmentes, kellemes élményt az első pillanattól az utolsóig. Ez egy hely, ahol kedvenced egyedi személyisége igazán megmutatkozhat – időtálló, magas minőségű fotókon, amelyeket örömmel őrzöl meg éveken át." }
  }
};

specialContent.glamour.de = { hero: "Elegante und ausdrucksstarke Bilder für private oder gewerbliche Zwecke", intro: ["Bei Aether Art Space entstehen professionelle Glamour-, Boudoir- und Fine-Art-Aktfotos, die Schönheit, Selbstvertrauen und Individualität feiern. Wir schaffen intime, künstlerische und elegante Bilder, die deine Persönlichkeit sichtbar machen."], packageHeading: "Unsere Glamour-, Boudoir- und Fine-Art-Pakete", packageLead: "Studio-Miete in allen Paketen enthalten", firstTimers: "Auch ohne Erfahrung willkommen!", sections: [["Für wen ist das Shooting?", "Für alle, die elegante, intime und selbstbewusste Porträts in einem privaten Budapester Studio möchten. Modelerfahrung ist nicht nötig – wir begleiten dich durch das gesamte Shooting."], ["Was passiert beim Shooting?", "Wir besprechen Stimmung, Outfits, Komfort und Bildideen. Danach führen wir dich bei Posing, Ausdruck und Details sicher durch die Session."], ["Privatsphäre und Komfort", "Du bestimmst deine Grenzen, das Styling und wie sinnlich oder künstlerisch die Bilder wirken. Die Session findet in privater Atmosphäre und deinem Tempo statt."], ["Was ist enthalten?", "Je nach Paket sind Studiozeit, Posing-Anleitung, Lichtsetzung, Outfitwechsel und eine Auswahl bearbeiteter Bilder enthalten."]], studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Unser Studio ist professionell und intim zugleich – ideal für Glamour-, Boudoir- und Fine-Art-Shootings.", studioBullets: ["Hochwertiges Licht, elegante Hintergründe und kreative Sets", "Privater Lounge-Bereich", "Make-up- und Stylingplatz", "Kaffee und Erfrischungen", "Viel Platz für Einzel- und Paarporträts"], studioTail: "Wir schaffen eine sichere, respektvolle und inspirierende Umgebung für ausdrucksstarke Bilder.", faqHeading: "FAQ", faq: [["Brauche ich Erfahrung vor der Kamera?", "Nein. Die meisten Kund:innen sind keine professionellen Models. Wir führen dich während der gesamten Session durch Posing, Ausdruck, Körperhaltung und kleine Anpassungen."], ["Kann ich entscheiden, wie sinnlich die Fotos werden?", "Ja. Vor dem Shooting besprechen wir dein Komfortniveau, deine Grenzen, deinen visuellen Stil und was nicht enthalten sein soll. Während der Session arbeiten wir nur mit Posen und Ideen, die sich für dich richtig anfühlen."], ["Was sollte ich zu einem Glamour- oder Boudoir-Shooting anziehen?", "Bring Outfits mit, in denen du dich selbstbewusst fühlst. Dein Komfort und dein visueller Stil werden vor dem Shooting gemeinsam besprochen."], ["Sind die Bilder privat?", "Ja. Deine Bilder bleiben privat und werden ohne deine Erlaubnis nicht öffentlich geteilt."], ["Werden die Bilder retuschiert?", "Ja. Eine Retusche in Magazinqualität ist bereits in unseren Paketen enthalten."], ["Kann ich die Bilder selbst verkaufen?", "Ja. Du kannst die finalen Bilder selbst nutzen und verkaufen. Wenn du spezielle kommerzielle Lizenz- oder Nutzungsrechte brauchst, können wir das vor dem Shooting besprechen."]] };
specialContent.models.de = { hero: "Model-Polaroids und Digitals für Einsteiger:innen und Portfolioaufbau", intro: ["Model-Digitals sind der erste Schritt in eine professionelle Modelkarriere. Wir erstellen natürliche, agenturtaugliche Bilder und zeigen dein aktuelles Erscheinungsbild authentisch."], sections: [["Was enthält eine Model-Digitals-Session?", "Wir erstellen klare, agenturtaugliche Digitals, die Gesicht, Körperproportionen, Haltung und natürliche Ausstrahlung zeigen – mit einfachen Porträts, Ganzkörper- und Profilaufnahmen sowie bei Bedarf einigen sauberen Portfoliofotos."], ["Für neue und erfahrene Models", "Geeignet für neue Models bei Agenturbewerbungen, Schauspieler:innen und Performer:innen bei Portfolio-Updates sowie erfahrene Models, die in Budapest frische Digitals brauchen."], ["Was soll ich anziehen?", "Bring schlichte, figurbetonte Kleidung in neutralen Farben mit: ein schwarzes oder weißes Oberteil, Jeans, saubere Schuhe und wenige Accessoires. Natürliches Haar und leichtes Make-up helfen Agenturen, deinen tatsächlichen Look zu beurteilen."], ["Posing-Anleitung inklusive", "Du musst nicht wissen, wie man posiert. Wir führen dich durch entspannte stehende, sitzende, Profil- und Ganzkörperposen, damit die Bilder klar, natürlich und für Agenturen oder Castings gut nutzbar sind."], ["Kostenlose PDF-Modelkarte", "Das ist ein branchenüblicher Standard: eine digitale Karte, die du Kund:innen und Agenturen geben kannst und die vier Fotos sowie deine wichtigsten Maße enthält."], ["" , ""]], packageHeading: "Unsere Pakete für Models und Agenturen", packageLead: "Model-Digitals und Portfolio-Shootings in Budapest", studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Professionelle Ausstattung, vielseitige Hintergründe und eine entspannte Umgebung für deinen Portfolioaufbau.", studioBullets: ["Agenturtaugliches Licht und Equipment", "Freundlicher Lounge-Bereich", "Make-up- und Stylingplatz", "Kaffee und Erfrischungen", "Flexibler Raum für Testshootings und Produktionen"], studioTail: "Wir begleiten dich vom ersten Digitals-Shooting bis zum fertigen Portfolio.", faqHeading: "FAQ", faq: [["Sind Polaroids und Digitals dasselbe?", "Sie sind eng verwandt: Digitals sind natürliche Agenturbilder und werden oft weiterhin Polaroids genannt."], ["Brauche ich Modelerfahrung?", "Nein. Die Session ist für Einsteiger:innen geeignet."], ["Kann ich die Bilder für Agenturbewerbungen nutzen?", "Ja, die Bilder zeigen deinen aktuellen Look klar und natürlich."], ["Wie bereite ich mich auf mein Model-Digitals-Shooting vor?", "Komm ausgeruht und bring schlichte, figurbetonte Kleidung in neutralen Farben, saubere Schuhe und wenige Accessoires mit. Trage dein Haar natürlich und wenig oder kein Make-up. Vermeide frische Sprühbräune oder alles, was deinen natürlichen Look verändert. Wenn eine Agentur besondere Anforderungen hat, bring sie bitte mit."]] };
specialContent.models.hu.faq.at(-1)[1] = "Érkezz kipihenten, hozz egyszerű, semleges színű ruhákat, és viseld természetesen a hajad, kevés vagy semmilyen sminkkel. Ha az ügynökségednek konkrét elvárásai vannak, hozd magaddal azokat is.";
specialContent.models.de.faq.at(-1)[1] = "Komm ausgeruht, bring schlichte Kleidung in neutralen Farben mit und trage dein Haar sowie wenig oder kein Make-up natürlich. Wenn eine Agentur besondere Anforderungen hat, bring sie bitte mit.";
specialContent.pet.de = { hero: "Fotoshootings mit Hunden, Katzen und anderen Haustieren", intro: ["Jedes Haustier verdient es, wie ein Familienmitglied fotografiert zu werden. Unser Budapester Studio bietet eine ruhige, komfortable Umgebung, in der Hunde, Katzen und andere Begleiter:innen vor der Kamera glänzen können. Mit professionellem Licht, Geduld und Kreativität halten wir die einzigartige Persönlichkeit deines Tieres fest – von spielerischer Energie bis zu sanften Momenten – und schaffen zeitlose Porträts, die du viele Jahre schätzen wirst."], packageHeading: "Unsere Tierfotografie-Pakete", packageLead: "Buche ein Shooting für Hund, Katze oder anderes Haustier", studioHeading: "Unser Fotostudio in Budapest", studioIntro: "Wir schaffen eine entspannte und einladende Umgebung, in der sich dein Tier wohl und gut aufgehoben fühlt. Unser Budapester Studio ist vollständig für Tierfotografie ausgestattet – mit Näpfen für frisches Wasser, viel Bewegungsfläche und professioneller Beleuchtung, die jedes Detail deines Tieres hervorhebt. Vor oder nach der Session könnt ihr einen kurzen Spaziergang im nahegelegenen Park machen, damit dein Tier ruhig und entspannt bleibt und die Bilder natürlich und charaktervoll werden.", studioBullets: ["Professionelles Setup – hochwertige Beleuchtung, dynamische Hintergründe und Equipment für Bewegung und klare Details", "Komfort an erster Stelle – ein einladender Lounge-Bereich, in dem sich Menschen und Tiere vor der Session vorbereiten und erholen können", "Kaffee und Erfrischungen – frisches Wasser für Tiere und Kaffee oder Tee für ihre Menschen, denn beide verdienen während der Session eine kleine Aufmerksamkeit", "Viel Platz und Sicherheit – komfortabler Raum für Tiere jeder Größe, auch für dynamische oder spielerische Aufnahmen"], studioTail: "Ob Porträts deines Hundes, deiner Katze oder eines anderen geliebten Begleiters: Unser Studio sorgt für eine reibungslose und angenehme Erfahrung von Anfang bis Ende. Hier kann der einzigartige Charakter deines Tieres in zeitlosen, hochwertigen Bildern sichtbar werden." };

export const mentoringContent = {
  en: { hero: "master studio photography with our 1-on-1 mentoring packages in our photo studio", intro: "At Aether Art Space, our Photography Mentoring program guides you from beginner to confident studio photographer—digital or analogue. Whether you want to master lighting in the studio, direct models, develop film, or perfect post-processing, we’ll walk you through everything step by step in an immersive, hands-on environment designed to accelerate your growth.", priceHeading: "Photographer Mentoring Packages from 99.000.HUF", packages: [{title:"Digital Photography Mentoring Package",description:"If you want to be a confident studio photographer who can handle the entire process of digital photography from beginning to end, this package is for you.",price:"99.000. HUF for 3+1 lessons",includes:["camera, laptop and software if needed","model fee","studio rent"],lessons:[["Lesson #1 - Studio Basics and Ground Work",["How to use the strobes and a digital camera in a studio setting confidently.","How to prepare everything for your photoshoot in Lesson #2"]],["Lesson #2 - Photoshoot with a pro model",["How to handle light and adapt it for different poses","How to instruct the model","How to experiment and pivot live"]],["Lesson #3 - Post-processing and retouching",["How to select your final set of images","Post-processing in Adobe Lightroom","High-end retouching in Adobe Photoshop"]]],free:"+1 - 2 hours for free in the studio"},{title:"Analogue Photography Mentoring Package",description:"If you want to learn how to shoot with film and also develop, scan and post-process the images through a real photoshoot with a professional model, this package is for you.",price:"99.000. HUF for 3 lessons",includes:["camera, laptop and software if needed","chemicals and equipment for developing film","model fee","studio rent"],lessons:[["Lesson #1 - Studio Basics and Ground Work",["How to use the strobes and a film camera in a studio setting confidently.","How to prepare everything for your photoshoot in Lesson #2","How to select a film suitable for your shoot"]],["Lesson #2 - Photoshoot with a pro model",["How to handle light and adapt it for different poses","How to instruct the model","How to experiment and pivot live"]],["Lesson #3 - Developing and post-processing",["How to develop black and white film","How to scan film","How to invert negatives and post-process the images"]]],free:"+1 - 2 hours for free in the studio"}], signHeading:"Sign Up for Mentoring", signBody:"Send us an email if you want to participate in digital or analogue photography mentoring in our studio. If you feel like you need something else, we can tailor our services for your needs!" },
  hu: { hero: "sajátítsd el a studiófotózást digitális vagy analóg személyes mentorálás csomagjainkkal Budapesti studiónkban", intro: "Az Aether Art Space fotós mentorálás programja segít, hogy a kezdőtől magabiztos stúdiófotóssá válj – digitálisan és analóg módon is. Akár a stúdióvilágítást szeretnéd megtanulni, a modellek irányításában fejlődnél, filmhívást gyakorolnál vagy az utómunkát tökéletesítenéd, lépésről lépésre végigvezetünk egy intenzív, gyakorlati környezetben, ahol gyorsan fejlődhetsz.", priceHeading:"Fotós mentorálás csomagok 99.000.Ft-tól", packages:[{title:"Digitális Fotográfus Mentorálás Csomag",description:"Ha magabiztos stúdiófotós szeretnél lenni, aki az elejétől a végéig kézben tudja tartani a digitális fotózás teljes folyamatát, akkor ez a csomag neked szól.",price:"99.000. HUF / 3 alkalom",includes:["fényképezőgép, laptop és szoftver (ha szükséges)","modell díja","stúdióbérlet"],lessons:[["1. alkalom - Stúdió Alapok és Előkészületek",["Hogyan használd a vakukat és a digitális fényképezőgépet stúdiókörnyezetben magabiztosan","Hogyan készíts elő mindent a 2. órai fotózáshoz"]],["2. alkalom - Fotózás profi modellel",["Hogyan kezeld a fényt és alkalmazd különböző pózokhoz","Hogyan instruáld a modellt","Hogyan kísérletezz és reagálj rugalmasan fotózás közben"]],["3. alkalom - Utómunka és retusálás",["Hogyan válaszd ki a végső képeket","Utómunka Adobe Lightroom programban","Professzionális retusálás Adobe Photoshopban"]]],free:"+1 alkalom - 2 órás önálló fotózás"},{title:"Analóg Fotográfus Mentorálás Csomag",description:"Ha szeretnél megtanulni filmmel fotózni, valamint előhívni, szkennelni és utómunkázni a képeket egy valódi fotózás során profi modellel, akkor ez a csomag neked szól.",price:"99.000. HUF / 3+1 alkalom",includes:["fényképezőgép, laptop és szoftver (ha szükséges)","vegyszerek és eszközök a film előhívásához","modell díja","stúdióbérlet"],lessons:[["1. alkalom - Stúdió Alapok és Előkészületek",["Hogyan használd a vakukat és a filmes fényképezőgépet magabiztosan stúdiókörnyezetben","Hogyan készíts elő mindent a 2. órai fotózáshoz","Hogyan válassz a fotózáshoz megfelelő filmet"]],["2. alkalom - Fotózás profi modellel",["Hogyan kezeld a fényt és alkalmazd különböző pózokhoz","Hogyan instruáld a modellt","Hogyan kísérletezz és reagálj rugalmasan fotózás közben"]],["3. alkalom - Előhívás és utómunka",["Hogyan hívj elő fekete-fehér filmet","Hogyan szkenneld a filmet","Hogyan invertálj negatívokat és végezz utómunkát a képeken"]]],free:"+1 alkalom - 2 órás önálló fotózás"}],signHeading:"Jelentkezz Mentor Programunkra",signBody:"Dobj egy üzenetet emailben, ha szeretnél részt venni mentor programunkon digitális vagy analóg studiós fotózáshoz! Ha nem pont erre van szükséged, szólj és személyre szabjuk neked az ajánlatunkat." },
  de: { hero: "lerne Studiofotografie in einem persönlichen Digital- oder Analog-Mentoring in unserem Fotostudio in Budapest", intro: "Im Fotografie-Mentoring von Aether Art Space entwickelst du dich vom Einstieg bis zur souveränen Studiofotografie weiter – digital oder analog. Ob du Studio-Licht setzen, Models anleiten, Film entwickeln oder deine Bildbearbeitung verbessern möchtest: Wir gehen alles Schritt für Schritt in einer intensiven, praxisnahen Umgebung durch.", priceHeading:"Fotografie-Mentoring ab 99.000 Ft", packages:[{title:"Mentoring-Paket Digitale Fotografie",description:"Dieses Paket ist für dich, wenn du den gesamten Prozess der digitalen Studiofotografie sicher von Anfang bis Ende beherrschen möchtest.",price:"99.000 Ft für 3 + 1 Termine",includes:["Kamera, Laptop und Software bei Bedarf","Modelhonorar","Studiomiete"],lessons:[["Termin 1 – Studio-Grundlagen und Vorbereitung",["Studio-Blitze und eine Digitalkamera sicher einsetzen","Alles für das Shooting beim zweiten Termin vorbereiten"]],["Termin 2 – Shooting mit einem Profi-Model",["Licht führen und an unterschiedliche Posen anpassen","Das Model klar anleiten","Während des Shootings experimentieren und flexibel reagieren"]],["Termin 3 – Bildbearbeitung und Retusche",["Die finale Bildauswahl treffen","Bildbearbeitung in Adobe Lightroom","Professionelle Retusche in Adobe Photoshop"]]],free:"+1: 2 Stunden freie Studiozeit"},{title:"Mentoring-Paket Analoge Fotografie",description:"Dieses Paket ist für dich, wenn du bei einem echten Shooting mit einem Profi-Model auf Film fotografieren und die Bilder anschließend entwickeln, scannen und bearbeiten möchtest.",price:"99.000 Ft für 3 Termine",includes:["Kamera, Laptop und Software bei Bedarf","Chemie und Ausrüstung für die Filmentwicklung","Modelhonorar","Studiomiete"],lessons:[["Termin 1 – Studio-Grundlagen und Vorbereitung",["Studio-Blitze und eine Filmkamera sicher einsetzen","Alles für das Shooting beim zweiten Termin vorbereiten","Den passenden Film für dein Shooting auswählen"]],["Termin 2 – Shooting mit einem Profi-Model",["Licht führen und an unterschiedliche Posen anpassen","Das Model klar anleiten","Während des Shootings experimentieren und flexibel reagieren"]],["Termin 3 – Entwicklung und Bildbearbeitung",["Schwarzweißfilm entwickeln","Film scannen","Negative invertieren und die Bilder bearbeiten"]]],free:"+1: 2 Stunden freie Studiozeit"}],signHeading:"Für das Mentoring anmelden",signBody:"Schreib uns eine E-Mail, wenn du am Mentoring für digitale oder analoge Fotografie teilnehmen möchtest. Falls du etwas anderes brauchst, stellen wir das Angebot gern auf deine Ziele zusammen." }
};

export const seasonalContent = {
  photoshoot: {
    en: {
      hero: "holiday themed photography for families, couples and all from professional photographers",
      intro: "At Aether Art Space, we create professional Christmas photoshoots that capture the warmth, joy, and magic of the holiday season. Whether you’re looking for elegant Christmas portraits, cozy family photos, or creative festive imagery for personal or commercial use, our Budapest studio offers a welcoming, fully equipped environment. Our experienced photographers ensure every image feels natural, polished, and full of seasonal spirit — the perfect way to celebrate and preserve your Christmas memories.",
      packageHeading: "Our Christmas Photoshoot Packages",
      packageLead: "get your picture taken with our professional photographers",
      studioHeading: "our Budapest photo studio",
      studioIntro: "The Aether Art Space studio is designed to be both professional and warm, creating the perfect holiday atmosphere for your Christmas photoshoot. We know that a welcoming environment helps everyone relax and enjoy the moment, so we’ve crafted a space that combines elegance, comfort, and a touch of festive magic — the ideal setting to capture joyful, timeless holiday memories.",
      studioBullets: ["Professional Setup – equipped with high-end lighting, creative backdrops, and everything needed for beautiful Christmas portraits", "Comfort First – a cozy lounge area where you can relax and enjoy the holiday spirit before your session", "Makeup & Styling Station – a well-lit area for last-minute touch-ups and preparation", "Gingerbread, Tea & Vinyl Music – sweet treats, hot tea, and festive tunes from our vintage record player set the mood", "Spacious & Flexible – designed to accommodate families, couples, or individual Christmas portrait sessions with ease"],
      studioTail: "Whether you’re planning a family Christmas shoot, couple portraits, or holiday-themed campaign images, our studio ensures a smooth, heartwarming experience from start to finish — a place where memories are made, smiles are real, and every photo shines with festive warmth."
    },
    hu: {
      hero: "Ünnepi tematikájú fotózások pároknak, családoknak, mindenkinek - profi fotósaink által",
      intro: "A karácsonyi fotózás az egyik legszebb módja annak, hogy megőrizd az ünnep varázsát. Az Aether Art Space budapesti stúdiójában professzionális karácsonyi fotózásokat készítünk, amelyek megragadják az ünnep melegségét, örömét és meghittségét. Legyen szó elegáns karácsonyi portrékról, családi képekről vagy kreatív ünnepi fotókról személyes vagy üzleti célra, barátságos stúdiónk tökéletes helyszínt biztosít. Tapasztalt fotósaink természetes, mégis kifinomult képeket készítenek – hogy minden pillanatot újra átélhess a karácsony varázslatában.",
      packageHeading: "Karácsonyi Fotózás Csomagjaink",
      packageLead: "válassz neked megfelelő csomagot Karácsonyi fotózásodhoz profi fotósainkkal",
      studioHeading: "Budapesti stúdiónk",
      studioIntro: "Az Aether Art Space stúdiót úgy alakítottuk ki, hogy egyszerre legyen professzionális és meghitt, megteremtve a tökéletes ünnepi hangulatot a karácsonyi fotózásodhoz. Tudjuk, hogy egy barátságos, kellemes környezet segít ellazulni és valóban élvezni a pillanatot, ezért olyan teret hoztunk létre, amely ötvözi az eleganciát, a kényelmet és a karácsonyi varázst – az ideális helyszín, ahol megörökítheted az ünnep örömteli, időtálló pillanatait.",
      studioBullets: ["Professzionális felszerelés – csúcskategóriás világítás, kreatív hátterek és minden, ami a gyönyörű karácsonyi portrékhoz szükséges", "Kényelem mindenekelőtt – meghitt lounge rész, ahol ellazulhatsz és ráhangolódhatsz az ünnepi hangulatra", "Smink- és styling sarok – jól megvilágított helyszín az utolsó simításokhoz és előkészületekhez", "Mézeskalács, forró tea és karácsonyi zene – házi sütemények, meleg tea és ünnepi dallamok szólnak a vintage lemezjátszónkról, hogy teljes legyen a hangulat", "Tágas és rugalmas tér – családi, páros vagy egyéni karácsonyi fotózásokhoz egyaránt tökéletes választás"],
      studioTail: "Akár családi karácsonyi fotózást, páros portrékat vagy ünnepi hangulatú kampányképeket tervezel, stúdiónk az elejétől a végéig gördülékeny, szívből jövő élményt nyújt – egy hely, ahol valódi mosolyok születnek, és minden kép a karácsony melegét sugározza."
    }
  },
  studio: {
    en: {
      hero: "A fully decorated, professional studio space in Budapest—perfect for your seasonal photoshoots.",
      introHeading: "A Festive and Professional Space for Your Christmas Photoshoots",
      intro: "Located in the heart of Budapest, our fully equipped and Christmas-decorated studio offers everything a photographer needs to create stunning holiday photos. From cozy backdrops and festive props to professional lighting and high-end gear, we’ve created a seasonal setting that makes holiday photoshoots effortless and beautiful.",
      introBullets: ["Beautiful Christmas decor, including two trees, fairy lights, and holiday props", "Professional lighting, backdrops, and essential equipment provided", "Flexible booking options, ideal for single sessions or full-day rentals", "Convenient central Budapest location with easy access and ample space"],
      decorationHeading: "Made with our Current Decoration",
      sectionHeading: "Everything You Need for a Seamless Holiday Shoot",
      sectionIntro: "Our studio is designed to support photographers in creating stunning holiday portraits, family sessions, and group photos without the hassle of setting up. From lights to decor, we’ve taken care of every detail so you can focus on capturing perfect moments.",
      sectionBullets: ["Holiday Decor: 2 Christmas trees, gift boxes, festive wreaths, and cozy furniture", "Professional Equipment: Softbox lights, backdrops, reflectors, and more", "High-Speed Wi-Fi: Easily connect and share your work on-site", "Changing Room and Waiting Area: Space for clients to prepare comfortably", "Props: Available for family sessions, couples, and individual portraits"],
      packageIntro: "We offer a range of rental packages so you can choose what works best for your holiday schedule. Whether you’re looking for a quick setup or an extended session, our packages are designed to provide value and flexibility.",
      contactHeading: "Book the studio for a Holiday Photo Session!",
      contactBody: "Our Christmas-themed studio books quickly during the holiday season. Reserve your session now to secure your preferred time and date. Our team is here to help with any special requests or additional equipment needs."
    },
    hu: {
      hero: "Ünnepi díszlettel berendezett, professzionális stúdióhelyiség Budapesten – tökéletes a szezonális fotózásokhoz.",
      introHeading: "Ünnepi és professzionális hely a karácsonyi fotózásokhoz",
      intro: "Budapest szívében található, teljesen felszerelt és karácsonyi hangulatú stúdiónk mindent tartalmaz, amire egy fotósnak szüksége van lenyűgöző ünnepi fotók készítéséhez. A hangulatos hátterektől és ünnepi kellékektől a professzionális világításig és csúcsminőségű felszerelésekig olyan szezonális környezetet hoztunk létre, amely egyszerűvé és gyönyörűvé teszi az ünnepi fotózást.",
      introBullets: ["Gyönyörű karácsonyi dekoráció, két fával, lámpasorokkal és ünnepi kellékekkel", "Professzionális világítás, háttér és alapvető felszerelés biztosított", "Rugalmas foglalási lehetőségek, ideális rövid fotózásokra, vagy egész napos bérlésre", "Budapest központjában, könnyen megközelíthető és tágas hely"],
      decorationHeading: "Aktuális dekorációnkkal készült",
      sectionHeading: "Minden, ami egy zökkenőmentes ünnepi fotózáshoz szükséges",
      sectionIntro: "Stúdiónkat úgy alakítottuk ki, hogy támogassa a fotósokat lenyűgöző ünnepi portrék, családi fotózások és csoportképek készítésében. A lámpáktól a dekorációig minden részletre odafigyeltünk, így a tökéletes pillanatok megörökítésére összpontosíthatsz.",
      sectionBullets: ["Ünnepi dekoráció: 2 karácsonyfa, díszdobozok, ünnepi koszorúk és hangulatos bútorok", "Professzionális felszerelés: Softbox lámpák, hátterek, reflektorok és egyebek", "Nagy sebességű Wi-Fi: Könnyen csatlakozhatsz és megoszthatod munkád a helyszínen", "Öltöző és várótér: Hely az ügyfelek számára a kényelmes felkészüléshez", "Kellékek: A család minden tagja számára"],
      packageIntro: "Bérleti csomagok skáláját kínáljuk, így kiválaszthatod, melyik a legmegfelelőbb a költségvetésednek. Akár gyors fotózást, akár hosszabb bérlést keresel, csomagjaink rugalmasságot biztosítanak.",
      contactHeading: "Foglald le stúdiónkat egy ünnepi fotózásra!",
      contactBody: "Karácsonyi tematikájú stúdiónk gyorsan betelik az ünnepi időszakban. Foglald le most az időpontodat, hogy biztosítsd a számodra megfelelő időt és dátumot. Csapatunk bármilyen különleges kérésben vagy extra felszerelésben is segít."
    }
  }
};

seasonalContent.photoshoot.de = { hero: "Festliche Weihnachtsfotografie für Familien, Paare und alle, die besondere Bilder wünschen", introHeading: "Weihnachtsfotos mit Wärme und Stil", intro: "Unser weihnachtlich dekoriertes Studio in Budapest bietet den perfekten Rahmen für Familien-, Paar- und Einzelporträts. Mit professionellem Licht und liebevollen Details entstehen natürliche, hochwertige Bilder.", packageHeading: "Unsere Weihnachts-Fotoshooting-Pakete", packageLead: "Wähle das passende Paket für dein Weihnachtsshooting", studioHeading: "Unser Studio in Budapest", studioIntro: "Unser Studio verbindet professionelle Ausstattung mit einer gemütlichen, festlichen Atmosphäre.", studioBullets: ["Professionelles Setup – hochwertige Beleuchtung, kreative Hintergründe und alles, was für schöne Weihnachtsporträts nötig ist", "Komfort an erster Stelle – ein gemütlicher Lounge-Bereich zum Entspannen und Einstimmen auf die Feiertage", "Make-up- und Stylingplatz – ein gut beleuchteter Bereich für letzte Auffrischungen und die Vorbereitung", "Lebkuchen, Tee und Vinyl-Musik – süße Leckereien, heißer Tee und festliche Musik von unserem Vintage-Plattenspieler schaffen die richtige Stimmung", "Viel Platz und Flexibilität – für Familien, Paare und individuelle Weihnachtsporträts"], studioTail: "Ob Familienbilder, Paarporträts oder saisonale Kampagnen: Wir sorgen für eine entspannte Erfahrung und zeitlose Weihnachtsfotos." };
seasonalContent.studio.de = { hero: "Professionell dekoriertes Weihnachtsstudio in Budapest – perfekt für saisonale Fotoshootings.", introHeading: "Festlicher Raum für eure Weihnachtsfotos", intro: "Unser komplett ausgestattetes und weihnachtlich dekoriertes Studio liegt im Herzen Budapests. Von gemütlichen Sets und festlichen Requisiten bis zu professionellem Licht ist alles vorbereitet.", introBullets: ["Weihnachtsdeko mit zwei Bäumen, Lichterketten und Requisiten", "Professionelles Licht, Hintergründe und wichtiges Equipment", "Flexible Buchung für einzelne Sessions oder ganze Tage", "Zentrale Lage mit viel Platz"], decorationHeading: "Mit unserer aktuellen Dekoration fotografiert", sectionHeading: "Alles für ein entspanntes Weihnachtsshooting", sectionIntro: "Wir haben jedes Detail vorbereitet, damit du dich auf deine Bilder konzentrieren kannst.", sectionBullets: ["Festliche Deko: zwei Weihnachtsbäume, Geschenkboxen, Kränze und gemütliche Möbel", "Professionelles Equipment: Softboxen, Hintergründe und Reflektoren", "Schnelles WLAN zum Verbinden und Teilen", "Umkleide und Wartebereich", "Requisiten für Familien, Paare und Einzelporträts"], packageIntro: "Wähle aus flexiblen Mietpaketen die passende Dauer für deine Weihnachtssession.", contactHeading: "Buche das Weihnachtsstudio", contactBody: "Unser Weihnachtsstudio ist in der Saison schnell ausgebucht. Sichere dir jetzt deinen Wunschtermin – bei besonderen Wünschen oder zusätzlichem Equipment helfen wir gern." };

export const seasonalImages = {
  photoshoot: [
    { src: "/images/wix/seasonal/christmas-01.jpg", width: 1868, height: 2802, alt: "Christmas photoshoot with a couple", title: "Piller family at Christmas", description: "Yearly Christmas family photoshoot in the studio" },
    { src: "/images/wix/seasonal/christmas-02.jpg", width: 1333, height: 2000, alt: "Christmas portrait in the studio", title: "Christmas photo of the smallest member of the family", description: "Smiling baby wearing a Santa hat, surrounded by Christmas lights in the studio." },
    { src: "/images/wix/seasonal/christmas-03.jpg", width: 1333, height: 2000, alt: "Festive studio portrait", title: "Christmas cat!", description: "You can also bring your pet to your holiday photoshoot." },
    { src: "/images/wix/seasonal/christmas-04.jpeg", width: 4570, height: 3047, alt: "Christmas family photography" },
    { src: "/images/wix/seasonal/christmas-05.jpg", width: 1333, height: 2000, alt: "Holiday portrait photography" },
    { src: "/images/wix/seasonal/christmas-06.jpg", width: 4000, height: 6000, alt: "Christmas-themed studio portrait" },
    { src: "/images/wix/seasonal/christmas-07.jpeg", width: 2228, height: 3342, alt: "Festive portrait in Budapest studio" },
    wixLiveGalleryImage("94c0c9_26d6e48509fa4e029ffc45564e76cf1c~mv2.jpeg", 3613, 5420, "Festive portrait in Budapest studio")
  ],
  studio: [
    { src: "/images/wix/seasonal/christmas-studio-hero.jpg", width: 5472, height: 3648, alt: "Christmas-themed studio in Budapest" },
    { src: "/images/wix/seasonal/christmas-studio-02.jpg", width: 6000, height: 4000, alt: "Christmas studio decoration" },
    { src: "/images/wix/seasonal/christmas-studio-03.jpg", width: 2963, height: 4444, alt: "Holiday studio props and decoration" },
    { src: "/images/wix/seasonal/christmas-studio-detail.jpg", width: 4000, height: 6000, alt: "Christmas studio detail" }
  ],
  studioIntro: wixLiveGalleryImage("christmas-studio-intro.jpg", 2345, 2931, "Christmas studio interior in Budapest"),
  studioGallery: [
    wixLiveGalleryImage("94c0c9_fe3770802fb24044b5dd17845f6134da~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_c8f896eaa5894fe0b3fbf0dfdd06a92b~mv2.jpg", 6000, 4000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_d5c1b93b74b34fccb00cb5a580376bbd~mv2.jpg", 2963, 4444, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_c6757868386b47bcab06e79247d07ae8~mv2.jpg", 4000, 6000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_20fb0d3da60d4c48bdd3d8f9ede94f1c~mv2.jpg", 3441, 5162, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_ec14ea5d87214d0a9bc79dd009d3bfe8~mv2.jpg", 4000, 6000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_d0dc54e081564e4abac11fffd44b6e1f~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_1f75b1c45d4e4aa09ebe93348d7ff570~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_54fcd2a3384241d3a997d0aab6faeb54~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_646cf2558fa1479d9b92c3ea2f926467~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_456d925e3a5148eb936323cb42c837a1~mv2.jpg", 1333, 2000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_8b49ce16deb34fbfb5137b71e70d59fd~mv2.jpg", 4000, 6000, "Christmas-themed studio in Budapest"),
    wixLiveGalleryImage("94c0c9_c5531b99cb1e4694848eb42218af711b~mv2.jpg", 4000, 6000, "Christmas-themed studio in Budapest")
  ]
};

export const profileContent = {
  daniel: {
    en: { name: "Dániel Z. Aczél", hero: "in-house photographer, studio owner", intro: ["Based in his Budapest photostudio Dániel crafts imagery that balances personal expression, intimacy, and bold vision.", "He works across a wide spectrum of genres — portrait, glamour, boudoir, nude & erotic art, fitness, and creative/conceptual photography. Whether shooting in his private studio or on location, his approach adapts to suit the idea: digital or analog, controlled lighting or ambient surroundings.", "Dániel’s sessions are rooted in collaboration. He believes in open communication — discussing your vision up front, tweaking references, and building a plan together. On set, he offers clear direction when needed but also gives space for genuine moments to unfold. His priority: respect, consent, and creating a safe, empowering environment — especially for first-time clients.", "In addition to commissioned work, Dániel publishes fine art books and limited print editions. One notable recent project is BLACK, a 168-page volume featuring dark studio imagery created over four years.", "Clients praise his professionalism, kindness, and ability to deliver high-quality results consistently. Dániel also welcomes travel assignments — if your project is calling him elsewhere, he’s happy to come along."], genresHeading: "Daniel is available for photoshoots in the following genres:", genres: ["nude-art", "glamour & boudoir", "portrait", "fitness", "creative", "product and commercial"], website: "aczel.pictures", websiteUrl: "https://aczel.pictures/", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }] },
    hu: { name: "Aczél Dániel Zoltán", hero: "házon belüli fotós, a stúdió tulajdonosa", intro: ["Dániel budapesti fotóstúdiójában olyan képeket készít, amelyekben a személyes önkifejezés, az intimitás és a merész látásmód egyensúlyba kerül.", "Munkája a műfajok széles skáláját öleli fel – portré, glamour, boudoir, akt és erotikus művészet, fitness, valamint kreatív és konceptuális fotózás. Saját stúdiójában és külső helyszíneken is fotózik, a megközelítését mindig az ötlethez igazítva: digitális vagy analóg technikával, kontrollált világítással vagy természetes környezetben.", "Dániel fotózásai az együttműködésre épülnek. Fontos számára a nyílt kommunikáció – előre egyezteti az elképzeléseidet, finomítja a referenciákat, és közösen alakítja ki a tervet. A fotózáson szükség esetén egyértelműen irányít, ugyanakkor teret enged a valódi pillanatok kibontakozásának. Elsődleges számára a tisztelet, a beleegyezés és a biztonságos, önbizalmat adó környezet megteremtése, különösen az első alkalommal érkezők számára.", "A megrendelt munkák mellett Dániel képzőművészeti könyveket és limitált példányszámú nyomatokat is publikál. Egyik jelentős, közelmúltbeli projektje a BLACK, egy 168 oldalas kötet, amely négy éven át készült, sötét stúdióhangulatú képeket tartalmaz.", "Ügyfelei nagyra értékelik professzionalizmusát, kedvességét és következetes, magas színvonalú munkáját. Dániel szívesen vállal utazással járó megbízásokat is – ha a projekt más helyszínre hívja, örömmel megy."], genresHeading: "Dániel elérhető fotózásokhoz az alábbi műfajokban:", genres: ["művészi akt", "glamour és boudoir", "portré", "fitness", "kreatív", "termék és reklám"], website: "aczel.pictures", websiteUrl: "https://aczel.pictures/", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }] }
  },
  alexandra: {
    en: { name: "Alexandra Kulcsár-Horváth", hero: "wedding, portrait and lifestyle photographer", intro: ["Based in Budapest, Alexandra creates natural, honest images that preserve the feeling of the people and moments in front of her camera.", "She specialises in wedding photography and relaxed portraits for business, dating profiles and personal memories. Her work also extends to lifestyle stories and pet photography, always with an attentive eye for genuine connection.", "Alexandra works calmly and collaboratively, helping clients feel comfortable and confident throughout the shoot. Whether she is documenting a wedding day or creating a portrait in the studio, she focuses on the details that make every story personal."], genresHeading: "Alexandra is available for photoshoots in the following genres:", genres: ["wedding", "portrait", "lifestyle", "business", "pet", "couples & families"], socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }] },
    hu: { name: "Kulcsár-Horváth Alexandra", hero: "esküvői, portré- és lifestyle fotós", intro: ["Alexandra Budapesten készít természetes, őszinte képeket, amelyek megőrzik a kamera előtt álló emberek és pillanatok valódi hangulatát.", "Esküvőfotózásra, valamint üzleti, társkereső és személyes célú természetes portrékra specializálódott. Lifestyle történeteket és kisállatfotózást is vállal, mindig figyelmesen keresve az őszinte kapcsolódás pillanatait.", "Alexandra nyugodtan és együttműködően dolgozik, hogy ügyfelei a fotózás teljes ideje alatt komfortosan és magabiztosan érezzék magukat. Akár egy esküvői napot dokumentál, akár stúdióportrét készít, azokra a részletekre figyel, amelyek minden történetet személyessé tesznek."], genresHeading: "Alexandra elérhető fotózásokhoz az alábbi műfajokban:", genres: ["esküvő", "portré", "lifestyle", "üzleti", "kisállat", "párok és családok"], socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }] }
  }
};

profileContent.daniel.de = { name: "Dániel Z. Aczél", hero: "Studiofotograf und Inhaber", intro: ["In seinem Budapester Fotostudio schafft Dániel Bilder zwischen persönlichem Ausdruck, Intimität und mutiger Vision.", "Er arbeitet in Porträt-, Glamour-, Boudoir-, Akt-, Fitness- und konzeptueller Fotografie – digital und analog, im Studio oder on location.", "Seine Shootings basieren auf Zusammenarbeit, klarer Kommunikation, Respekt und Einverständnis. Besonders Einsteiger:innen begleitet er sicher und aufmerksam.", "Neben Auftragsarbeiten veröffentlicht Dániel Fine-Art-Bücher und limitierte Editionen. Sein Projekt BLACK umfasst 168 Seiten dunkler Studiofotografie.", "Kund:innen schätzen seine Professionalität, Freundlichkeit und konstant hochwertige Ergebnisse. Auch Reiseaufträge übernimmt er gern."], genresHeading: "Dániel arbeitet in diesen Genres:", genres: ["Fine-Art-Akt", "Glamour und Boudoir", "Porträt", "Fitness", "Kreativ", "Produkt und Werbung"], website: "aczel.pictures", websiteUrl: "https://aczel.pictures/", socials: [{ type: "instagram", label: "Instagram", href: "https://instagram.com/aczel_aethereal" }, { type: "x", label: "X", href: "https://x.com/aczel_pictures" }] };
profileContent.alexandra.de = { name: "Alexandra Kulcsár-Horváth", hero: "Hochzeits-, Porträt- und Lifestylefotografin", intro: ["Alexandra arbeitet in Budapest und schafft natürliche, ehrliche Bilder, die die Stimmung von Menschen und Momenten bewahren.", "Sie ist auf Hochzeiten sowie entspannte Business-, Dating- und persönliche Porträts spezialisiert. Außerdem fotografiert sie Lifestylegeschichten und Haustiere mit einem aufmerksamen Blick für echte Verbindungen.", "Alexandra arbeitet ruhig und kollaborativ und gibt dir Sicherheit vor der Kamera. Sie achtet auf die Details, die jede Geschichte persönlich machen."], genresHeading: "Alexandra arbeitet in diesen Genres:", genres: ["Hochzeit", "Porträt", "Lifestyle", "Business", "Tiere", "Paare und Familien"], socials: [{ type: "instagram", label: "Instagram", href: "https://www.instagram.com/aurea_fotografia_/" }] };

export const profileImages = {
  daniel: {
    portrait: { src: "/images/wix/profile/daniel-portrait.jpg", width: 612, height: 630, alt: "Dániel Z. Aczél photographer" },
    gallery: [
    { src: "/images/wix/profile/daniel-01.jpg", width: 666, height: 999, alt: "Dániel photography portfolio image" },
    { src: "/images/wix/profile/daniel-02.jpg", width: 3271, height: 4090, alt: "Dániel photography portfolio image" },
    { src: "/images/wix/profile/daniel-03.jpg", width: 1000, height: 1500, alt: "Dániel photography portfolio image" },
    { src: "/images/wix/profile/daniel-04.jpg", width: 3648, height: 4560, alt: "Dániel photography portfolio image" },
    { src: "/images/wix/profile/daniel-05.jpg", width: 4191, height: 5240, alt: "Dániel photography portfolio image" },
    { src: "/images/wix/profile/daniel-06.jpg", width: 1000, height: 1500, alt: "Dániel photography portfolio image" }
    ]
  },
  alexandra: {
    portrait: { src: "/images/photographers/photographers-13.jpg", width: 800, height: 1200, alt: "Alexandra Kulcsár-Horváth photographer" },
    gallery: [
      { src: "/images/wix/wedding/wedding-04.jpg", width: 1000, height: 1500, alt: "Wedding couple photography by Alexandra Kulcsár-Horváth" },
      { src: "/images/photographers/photographers-18.jpg", width: 800, height: 1200, alt: "Portrait photography by Alexandra Kulcsár-Horváth" },
      { src: "/images/photographers/photographers-17.jpg", width: 800, height: 1200, alt: "Lifestyle photography by Alexandra Kulcsár-Horváth" },
      { src: "/images/photographers/photographers-22.jpg", width: 800, height: 1200, alt: "Business portrait photography by Alexandra Kulcsár-Horváth" },
      { src: "/images/wix/service/pet-05.jpg", width: 1333, height: 2000, alt: "Pet photography by Alexandra Kulcsár-Horváth" },
      { src: "/images/photographers/photographers-20.jpg", width: 800, height: 1200, alt: "Couple portrait photography by Alexandra Kulcsár-Horváth" }
    ]
  }
};

export const mentoringImages = {
  mentors: [
    { src: "/images/wix/mentoring/mentoring-01.jpg", width: 612, height: 630, alt: "Professional photography mentor" },
    { src: "/images/wix/mentoring/mentoring-02.jpg", width: 2716, height: 3395, alt: "Photography mentor" },
    { src: "/images/wix/mentoring/mentoring-03.jpg", width: 500, height: 500, alt: "Photography mentor" },
    { src: "/images/wix/mentoring/mentoring-04.jpg", width: 1000, height: 1000, alt: "Photography mentor" }
  ],
  digital: [
    { src: "/images/wix/mentoring/digital-01.jpg", width: 1500, height: 1000, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-02.jpg", width: 1000, height: 1250, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-03.jpg", width: 1500, height: 1000, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-04.jpg", width: 4191, height: 5240, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-05.jpg", width: 1000, height: 1500, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-06.jpg", width: 1000, height: 1500, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-07.jpg", width: 1500, height: 1000, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-08.jpg", width: 1000, height: 1500, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-09.jpg", width: 1000, height: 1500, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-10.jpg", width: 3923, height: 4904, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-11.jpg", width: 3467, height: 4334, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-12.jpg", width: 6000, height: 4000, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-13.jpg", width: 666, height: 999, alt: "Digital photography mentoring" },
    { src: "/images/wix/mentoring/digital-14.jpg", width: 1500, height: 1000, alt: "Digital photography mentoring" }
  ],
  analogue: [
    { src: "/images/wix/mentoring/analogue-01.jpg", width: 3607, height: 5411, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-02.jpg", width: 1000, height: 1500, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-03.jpg", width: 3505, height: 4381, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-04.jpg", width: 3271, height: 4090, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-05.jpg", width: 1500, height: 1000, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-06.jpg", width: 2937, height: 4426, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-07.jpg", width: 2759, height: 3448, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-08.jpg", width: 3696, height: 4620, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-09.jpg", width: 1000, height: 1500, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-10.jpg", width: 1000, height: 1500, alt: "Analogue photography mentoring" },
    { src: "/images/wix/mentoring/analogue-11.jpg", width: 1000, height: 1500, alt: "Analogue photography mentoring" }
  ]
};

export const postBookingContent = {
  en: {
    intro: "We’ll confirm your appointment by email within 24 hours.",
    rulesHeading: "A few things to know:",
    closing: ["Thanks for helping us keep the studio clean and running smoothly.", "See you soon!"],
    sections: [
      ["Cancellations & changes", [
        "To cancel or reschedule, please contact us by email or phone.",
        "Cancellations made more than 24 hours but within 7 days of your shoot are charged 50% of the rental fee.",
        "Cancellations within 24 hours are charged in full."
      ]],
      ["Payment", [
        "Payment is made on site by cash or card.",
        "We do not accept bank transfers.",
        "We issue an official VAT invoice on site."
      ]],
      ["Arriving", [
        "Your booking starts at the reserved time. If you arrive early and the studio is open, you’re welcome to wait with a coffee.",
        "If the studio is available, you may start early or extend your booking by the hour.",
        "Setup and cleanup are part of your booking time. Setting up the lights or doing make-up in the studio also counts toward your booked time.",
      ]]
    ]
  },
  hu: {
    intro: "Foglalásodat 24 órán belül e-mailben visszaigazoljuk.",
    rulesHeading: "Néhány fontos tudnivaló:",
    closing: ["Köszönjük, hogy segítesz tisztán és rendezetten tartani a stúdiót.", "Hamarosan találkozunk!"],
    sections: [
      ["Lemondás és módosítás", [
        "Lemondás vagy módosítás esetén kérjük, e-mailben vagy telefonon vedd fel velünk a kapcsolatot.",
        "A fotózás előtti 24 órán túl, de 7 napon belüli lemondás esetén a bérleti díj 50%-át felszámítjuk.",
        "24 órán belüli lemondásnál a teljes díjat felszámítjuk."
      ]],
      ["Fizetés", [
        "A helyszínen készpénzzel vagy bankkártyával fizethetsz.",
        "Banki átutalást nem fogadunk el.",
        "A helyszínen minden esetben hivatalos, áfás számlát állítunk ki."
      ]],
      ["Érkezés", [
        "A foglalásod a lefoglalt időpontban kezdődik. Ha korábban érkezel és már nyitva vagyunk, várakozhatsz nálunk egy kávé mellett.",
        "Ha a stúdió szabad, korábban is kezdhetsz, illetve óránként hosszabbíthatsz.",
        "A berendezés és az elpakolás a foglalási idő része. A lámpák beállítása és a stúdióban történő sminkelés is beleszámít a foglalási időbe.",
      ]]
    ]
  }
};

postBookingContent.de = {
  intro: "Wir bestätigen deinen Termin innerhalb von 24 Stunden per E-Mail.", rulesHeading: "Wichtige Hinweise:", closing: ["Danke, dass du uns hilfst, das Studio sauber und reibungslos zu betreiben.", "Bis bald!"],
  sections: [["Stornierungen und Änderungen", ["Für eine Stornierung oder Umbuchung kontaktiere uns bitte per E-Mail oder Telefon.", "Stornierungen mehr als 24 Stunden, aber innerhalb von sieben Tagen vor dem Shooting werden mit 50 % der Mietgebühr berechnet.", "Bei einer Stornierung innerhalb von 24 Stunden fällt die volle Gebühr an."]], ["Zahlung", ["Du zahlst vor Ort bar oder mit Karte.", "Banküberweisungen akzeptieren wir nicht.", "Eine offizielle Rechnung mit Mehrwertsteuer erhältst du vor Ort."]], ["Ankunft", ["Deine Buchung beginnt zur reservierten Zeit. Wenn du früher kommst und das Studio geöffnet ist, kannst du bei einem Kaffee warten.", "Ist das Studio frei, kannst du früher beginnen oder stundenweise verlängern.", "Auf- und Abbau gehören zur Buchungszeit. Auch das Einrichten der Beleuchtung und das Schminken im Studio zählen zur gebuchten Zeit."]]]
};

export const selfiePostBookingContent = {
  en: {
    intro: "We’ve received your private selfie studio booking request. We’ll confirm your appointment by email within 24 hours.",
    rulesHeading: "A few things to know:",
    closing: ["Please arrive ready to create at your reserved time.", "See you soon!"],
    sections: [
      ["Cancellations & changes", [
        "To cancel or reschedule, please contact us by email or phone.",
        "Cancellations made more than 24 hours but within 7 days of your session are charged 50% of the booking fee.",
        "Cancellations within 24 hours are charged in full."
      ]],
      ["Payment", [
        "Payment is made on site by cash or card.",
        "We issue an official VAT invoice on site."
      ]],
      ["Your time", [
        "Your session starts at your booked time. Please avoid arriving much earlier, as entry before your booking is not guaranteed.",
        "Your booking includes setup and cleanup time."
      ]]
    ]
  },
  hu: {
    intro: "Megkaptuk a privát szelfi stúdiózásodra vonatkozó foglalási kérelmedet. Időpontodat 24 órán belül e-mailben visszaigazoljuk.",
    rulesHeading: "Néhány fontos tudnivaló:",
    closing: ["Érkezz a lefoglalt időpontra alkotásra készen.", "Hamarosan találkozunk!"],
    sections: [
      ["Lemondás és módosítás", [
        "Lemondás vagy módosítás esetén kérjük, e-mailben vagy telefonon vedd fel velünk a kapcsolatot.",
        "A fotózás előtti 24 órán túl, de 7 napon belüli lemondás esetén a foglalási díj 50%-át felszámítjuk.",
        "24 órán belüli lemondásnál a teljes díjat felszámítjuk."
      ]],
      ["Fizetés", [
        "A helyszínen készpénzzel vagy bankkártyával fizethetsz.",
        "A helyszínen hivatalos, áfás számlát állítunk ki."
      ]],
      ["A te időd", [
        "A foglalásod a lefoglalt időpontban kezdődik. Kérjük, ne érkezz jóval korábban, mert az időpontod előtti bejutást nem tudjuk garantálni.",
        "A foglalási idő a berendezést és az elpakolást is tartalmazza."
      ]]
    ]
  },
  de: {
    intro: "Wir haben deine Anfrage für eine private Selfie-Session erhalten. Wir bestätigen deinen Termin innerhalb von 24 Stunden per E-Mail.",
    rulesHeading: "Wichtige Hinweise:",
    closing: ["Komm zu deiner reservierten Zeit bereit zum Kreativsein.", "Bis bald!"],
    sections: [
      ["Stornierungen und Änderungen", [
        "Für eine Stornierung oder Umbuchung kontaktiere uns bitte per E-Mail oder Telefon.",
        "Stornierungen mehr als 24 Stunden, aber innerhalb von sieben Tagen vor der Session werden mit 50 % der Buchungsgebühr berechnet.",
        "Bei einer Stornierung innerhalb von 24 Stunden fällt die volle Gebühr an."
      ]],
      ["Zahlung", [
        "Du zahlst vor Ort bar oder mit Karte.",
        "Eine offizielle Rechnung mit Mehrwertsteuer erhältst du vor Ort."
      ]],
      ["Deine Zeit", [
        "Deine Session beginnt zur gebuchten Zeit. Bitte komm nicht viel früher, da wir den Einlass vor deinem Termin nicht garantieren können.",
        "Auf- und Abbau gehören zur Buchungszeit. Auch das Einrichten der Beleuchtung und das Schminken im Studio zählen zur gebuchten Zeit."
      ]]
    ]
  }
};

export const weddingContent = {
  en: {
    hero: "Natural, elegant wedding photos—from getting ready to the last dance",
    intro: "We photograph weddings with a balance of honest documentary moments and refined editorial portraits. Based in Budapest and available throughout Hungary, we preserve the atmosphere, emotions and details that make your celebration uniquely yours.",
    subIntro: "Flexible coverage for intimate ceremonies, full wedding days and celebrations across Hungary.",
    glanceHeading: "Wedding Photography at a Glance", glanceIntro: "Flexible wedding photography for intimate ceremonies, celebrations and complete wedding days in Budapest and throughout Hungary.",
    glance: ["Two photographers included in every package", "Up to 10 hours of wedding-day coverage", "100–1,000 edited photographs, depending on the package", "Sneak peek within one week", "Complete private gallery within one month", "No travel fee within 50 km of Budapest", "Digital and analogue photography available", "Packages tailored after a personal consultation"],
    packagesHeading: "Our Wedding Photography Packages", packagesIntro: "Wedding photography packages for intimate ceremonies, full-day celebrations, creative bridal portraits and post-wedding photoshoots.",
    buildHeading: "Build Your Wedding Photography Coverage", buildIntro: "Start with one of our wedding photography packages, then tailor the coverage to your celebration. During your consultation, we help you choose the moments and optional services that matter most to you.",
    coverage: [["Preparations Pictures", "Natural behind-the-scenes coverage of the morning preparations, from final details and getting ready to the anticipation before the ceremony.", "included in the Full Wedding Day Package"], ["Creative Couple Portraits", "A relaxed portrait session for the two of you, creating romantic, editorial images that feel personal, intimate, and beautifully composed.", "included in the Full Wedding Day Package"], ["Ceremony Pictures", "Timeless photographs of your ceremony, capturing the vows, emotions, details, and quiet in-between moments that make it yours.", "included in every package"], ["Reception Photography", "Warm, candid coverage of your reception, including greetings, speeches, dinner moments, decorations, and the atmosphere of the celebration.", "included from the Ceremony & Celebration Package"], ["Group & Family Portraits", "Beautifully arranged family and guest portraits, photographed with care so everyone important to you is remembered.", "included in every package"], ["Party Photography", "Energetic coverage of the evening celebration, from the first dance to the dance floor, laughter, movement, and late-night memories.", "included from the Ceremony & Celebration Package"]],
    optionalHeading: "Optional Photography Sessions", optionalIntro: "Additional sessions and formats to make your wedding collection even more personal.", options: [["Engagement Photoshoot", "A relaxed portrait session before your wedding, creating natural, romantic images while helping you feel comfortable together in front of the camera. Choose a meaningful location or join us in our Budapest studio.", "add this to any package for 59.000. HUF"], ["Bridal Boudoir Photography", "An elegant, intimate bridal portrait session created with sensitivity, confidence, and a refined editorial touch. Either on the spot or in a separate studio session.", "add this to any package for 59.000. HUF"], ["Analogue Wedding Photography", "Analogue photographs bring rich tones and a nostalgic quality, creating distinctive images that feel intimate, authentic and beautifully imperfect.", "add to any package for 39.000. HUF"], ["Polaroid Camera Rental", "Let your guests capture spontaneous moments and create instant keepsakes throughout the celebration with a classic instant camera.", "add to any package for 59.000. HUF"], ["Selfie Corner Rental", "A self-service photo area where guests can take relaxed, playful portraits throughout the celebration without a photographer.", "add to any package for 69.000. HUF"]],
    photographersHeading: "Meet Your Wedding Photographers", photographersIntro: "Two distinct personalities. Two different perspectives. One shared vision. We notice different details and respond to different moments. Working together allows us to tell a richer, more complete story of your wedding—while giving you the freedom to experience the day naturally.", photographers: [["Alexandra Kulcsár-Horváth", "Wedding, portrait and lifestyle photographer", "Alexandra brings a sensitive, intuitive approach to wedding photography, focusing on natural expressions, personal connections and the quiet moments that can easily pass unnoticed."], ["Dániel Z. Aczél", "Photographer and founder of Aether Art Space", "Dániel combines precise composition and creative lighting with an editorial perspective. Working in both digital and analogue photography, he brings a distinctive visual character to each wedding story."]],
    approachHeading: "Our Approach to Your Wedding Day", approachIntro: "Thoughtful photography that lets you stay present in the moment.", testimonialHeading: "Testimonials", testimonialIntro: "Kind words from couples we’ve photographed", testimonial: "Szandi did an amazing job photographing our wedding day. From our very first contact, she was flexible, supportive, and genuinely invested in making sure everything ran smoothly. Through multiple planning meetings, we worked together to finalise all the logistics, and she always made us feel heard and confident about our choices.\nOn the day itself, we particularly appreciated her ideas around timing, posing, and scene selection. Her calm communication and clear directions helped us relax in front of the camera, and she captured moments we didn’t even realise were happening. The result is a gallery that feels natural, emotional, and true to us.\nWe couldn’t recommend Szandi highly enough to any couple looking for a photographer who is both talented and incredibly easy to work with.", testimonialName: "Martin & Chris", processHeading: "How to Book Your Wedding Photography", processIntro: "A simple, personal process from your first message to the final gallery.", formHeading: "Tell Us About Your Wedding", formIntro: "Let’s create a photography package around your plans", formBody: "Planning a wedding in Budapest or elsewhere in Hungary? Send us your date, venue and a few details about your celebration. We will check availability and prepare a photography offer tailored to your plans."
  },
  hu: {
    hero: "lenyűgöző képek különböző stílusokban személyre szabva", intro: "Az Aether Art Space professzionális glamour, boudoir és fine art akt fotózásra specializálódott, amely a szépséget, az önbizalmat és az egyediséget ünnepli. Legyen szó intim boudoir portrékról, művészi képekről vagy elegáns glamour fotózásról, kifinomult, magas minőségű vizuális anyagokat készítünk, amelyek kiemelik az egyedi lényeged és időtálló művészetté alakítják a víziód.", glanceHeading: "Wedding Photography at a Glance", glanceIntro: "Flexible wedding photography for intimate ceremonies, celebrations and complete wedding days in Budapest and throughout Hungary.", glance: ["Two photographers included in every package", "Up to 10 hours of wedding-day coverage", "100–1,000 edited photographs, depending on the package", "Sneak peek within one week", "Complete private gallery within one month", "Travel included within 50 km of Budapest", "Digital and analogue photography available", "Packages tailored after a personal consultation"], packagesHeading: "Glamour, Boudoir és Művészi Fotózás Csomagjaink", packagesIntro: "minden csomag tartalmazza a studióbérlést is", buildHeading: "Build Your Wedding Photography Coverage", buildIntro: "Start with one of our wedding photography packages, then tailor the coverage to your celebration. During your consultation, we help you choose the moments and optional services that matter most to you.", coverage: [["Preparations Pictures", "Natural behind-the-scenes coverage of the morning preparations, from final details and getting ready to the anticipation before the ceremony.", "included in the Full Wedding Day Package"], ["Creative Couple Portraits", "A relaxed portrait session for the two of you, creating romantic, editorial images that feel personal, intimate, and beautifully composed.", "included in the Full Wedding Day Package"], ["Ceremony Pictures", "Timeless photographs of your ceremony, capturing the vows, emotions, details, and quiet in-between moments that make it yours.", "included in every package"], ["Reception Photography", "Warm, candid coverage of your reception, including greetings, speeches, dinner moments, decorations, and the atmosphere of the celebration.", "included from the Ceremony & Celebration Package"], ["Group & Family Portraits", "Beautifully arranged family and guest portraits, photographed with care so everyone important to you is remembered.", "included in every package"], ["Party Photography", "Energetic coverage of the evening celebration, from the first dance to the dance floor, laughter, movement, and late-night memories.", "included from the Ceremony & Celebration Package"]], optionalHeading: "Optional Photography Sessions", optionalIntro: "Additional sessions and formats to make your wedding collection even more personal.", options: [["Engagement Photoshoot", "A relaxed portrait session before your wedding, creating natural, romantic images while helping you feel comfortable together in front of the camera.", "add this to any package for 59.000. HUF"], ["Bridal Boudoir Photography", "An elegant, intimate bridal portrait session created with sensitivity, confidence, and a refined editorial touch.", "add this to any package for 59.000. HUF"], ["Analogue Wedding Photography", "Analogue photographs bring rich tones and a nostalgic quality, creating distinctive images that feel intimate, authentic and beautifully imperfect.", "add to any package for 39.000. HUF"], ["Polaroid Camera Rental", "Let your guests capture spontaneous moments and create instant keepsakes throughout the celebration with a classic instant camera.", "add to any package for 59.000. HUF"], ["Selfie Corner Rental", "A self-service photo area where guests can take relaxed, playful portraits throughout the celebration without a photographer.", "add to any package for 69.000. HUF"]], photographersHeading: "Meet Your Wedding Photographers", photographersIntro: "Two distinct personalities. Two different perspectives. One shared vision.", photographers: [["Alexandra Kulcsár-Horváth", "Wedding, portrait and lifestyle photographer", "Alexandra brings a sensitive, intuitive approach to wedding photography."], ["Dániel Z. Aczél", "Photographer and founder of Aether Art Space", "Dániel combines precise composition and creative lighting with an editorial perspective."]], approachHeading: "Our Approach to Your Wedding Day", approachIntro: "Thoughtful photography that lets you stay present in the moment.", testimonialHeading: "Testimonials", testimonialIntro: "Kind words from couples we’ve photographed", testimonial: "Szandi did an amazing job photographing our wedding day. From our very first contact, she was flexible, supportive, and genuinely invested in making sure everything ran smoothly. Through multiple planning meetings, we worked together to finalise all the logistics, and she always made us feel heard and confident about our choices.\nOn the day itself, we particularly appreciated her ideas around timing, posing, and scene selection. Her calm communication and clear directions helped us relax in front of the camera, and she captured moments we didn’t even realise were happening. The result is a gallery that feels natural, emotional, and true to us.\nWe couldn’t recommend Szandi highly enough to any couple looking for a photographer who is both talented and incredibly easy to work with.", testimonialName: "Martin & Chris", processHeading: "How to Book Your Wedding Photography", processIntro: "A simple, personal process from your first message to the final gallery.", formHeading: "Tell Us About Your Wedding", formIntro: "Let’s create a photography package around your plans", formBody: "Planning a wedding in Budapest or elsewhere in Hungary? Send us your date, venue and a few details about your celebration. We will check availability and prepare a photography offer tailored to your plans."
  }
};

weddingContent.de = { ...weddingContent.en,
  hero: "Natürliche, elegante Hochzeitsfotos – vom Getting Ready bis zum letzten Tanz",
  intro: "Wir fotografieren Hochzeiten mit einer Mischung aus ehrlichen Reportage-Momenten und stilvollen Porträts. Von Budapest aus begleiten wir euch in ganz Ungarn und bewahren die Atmosphäre, Gefühle und Details eurer Feier.",
  subIntro: "Flexible Begleitung für intime Zeremonien, komplette Hochzeitstage und Feiern in ganz Ungarn.",
  glanceHeading: "Hochzeitsfotografie auf einen Blick", glanceIntro: "Flexible Hochzeitsfotografie für intime Zeremonien, Feiern und komplette Hochzeitstage in Budapest und ganz Ungarn.",
  glance: ["Zwei Fotograf:innen in jedem Paket", "Bis zu 10 Stunden Begleitung", "100–1.000 bearbeitete Fotos je nach Paket", "Sneak Peek innerhalb einer Woche", "Private Komplettgalerie innerhalb eines Monats", "Keine Anfahrtskosten im Umkreis von 50 km um Budapest", "Digitale und analoge Fotografie möglich", "Pakete nach persönlicher Beratung"],
  packagesHeading: "Unsere Hochzeitsfotografie-Pakete", packagesIntro: "Pakete für intime Zeremonien, komplette Hochzeitstage, kreative Brautporträts und After-Wedding-Shootings.",
  buildHeading: "Stellt eure Hochzeitsbegleitung zusammen", buildIntro: "Beginnt mit einem Paket und passt die Begleitung an eure Feier an. In der Beratung helfen wir euch, die wichtigsten Momente und Extras auszuwählen.",
  coverage: [["Getting-Ready-Fotos", "Natürliche Einblicke in die Vorbereitungen am Morgen – von den letzten Details bis zur Vorfreude vor der Zeremonie.", "im Paket Ganzer Hochzeitstag enthalten"], ["Kreative Paarporträts", "Eine entspannte Porträtsession für euch beide mit romantischen, persönlichen und stilvoll komponierten Bildern.", "im Paket Ganzer Hochzeitstag enthalten"], ["Zeremoniefotos", "Zeitlose Bilder von Gelübden, Emotionen und den stillen Momenten dazwischen.", "in jedem Paket enthalten"], ["Reportage der Feier", "Warme, ungestellte Bilder von Empfang, Reden, Dinner, Dekoration und Atmosphäre.", "ab dem Paket Zeremonie & Feier enthalten"], ["Gruppen- und Familienporträts", "Sorgfältig arrangierte Porträts mit den Menschen, die euch wichtig sind.", "in jedem Paket enthalten"], ["Partyfotos", "Energiegeladene Bilder vom ersten Tanz bis zur Tanzfläche und den Erinnerungen der Nacht.", "ab dem Paket Zeremonie & Feier enthalten"]],
  optionalHeading: "Optionale Shootings", optionalIntro: "Zusätzliche Formate für eine noch persönlichere Hochzeitskollektion.",
  options: [["Engagement-Shooting", "Eine entspannte Porträtsession vor der Hochzeit – romantische Bilder und mehr Sicherheit vor der Kamera.", "zu jedem Paket für 59.000 HUF zubuchbar"], ["Bridal-Boudoir-Fotografie", "Eine elegante, intime Brautporträtsession mit Sensibilität und editorialem Stil.", "zu jedem Paket für 59.000 HUF zubuchbar"], ["Analoge Hochzeitsfotografie", "Analoge Bilder mit satten Tönen und nostalgischer, authentischer Anmutung.", "zu jedem Paket für 39.000 HUF zubuchbar"], ["Polaroid-Kamera mieten", "Eure Gäste halten spontane Momente als Sofortbilder fest.", "zu jedem Paket für 59.000 HUF zubuchbar"], ["Selfie-Ecke mieten", "Ein Self-Service-Fotobereich für spielerische Porträts ohne Fotograf:in.", "zu jedem Paket für 69.000 HUF zubuchbar"]],
  photographersHeading: "Lernt eure Hochzeitsfotograf:innen kennen", photographersIntro: "Zwei Persönlichkeiten. Zwei Perspektiven. Eine gemeinsame Vision. Wir achten auf unterschiedliche Details und reagieren auf unterschiedliche Momente. Gemeinsam erzählen wir eine reichere, vollständigere Geschichte eurer Hochzeit – und geben euch zugleich die Freiheit, den Tag ganz natürlich zu erleben.", photographers: [["Alexandra Kulcsár-Horváth", "Hochzeits-, Porträt- und Lifestylefotografin", "Alexandra arbeitet einfühlsam und intuitiv und achtet auf natürliche Ausdrücke und leise, leicht übersehene Momente."], ["Dániel Z. Aczél", "Fotograf und Gründer von Aether Art Space", "Dániel verbindet präzise Komposition und kreatives Licht mit einer editoriellen Perspektive – digital und analog."]],
  approachHeading: "Unser Ansatz für euren Hochzeitstag", approachIntro: "Aufmerksame Fotografie, damit ihr im Moment bleiben könnt.", testimonialHeading: "Stimmen unserer Paare", testimonialIntro: "Liebe Worte von Paaren, die wir fotografiert haben.", processHeading: "So bucht ihr eure Hochzeitsfotografie", processIntro: "Ein persönlicher, unkomplizierter Weg von der ersten Nachricht bis zur Galerie.", formHeading: "Erzählt uns von eurer Hochzeit", formIntro: "Wir stellen ein Paket rund um eure Pläne zusammen.", formBody: "Plant ihr eine Hochzeit in Budapest oder anderswo in Ungarn? Schickt uns Datum, Ort und ein paar Details. Wir prüfen die Verfügbarkeit und erstellen ein passendes Angebot."
};

const weddingPackages = [
  { titleLines: ["Ceremony", "Photography Package"], description: "Beautiful ceremony coverage, group pictures and a brief couple portrait session at your chosen venue.", price: "109.000. HUF", features: ["ceremony", "group pictures", "a brief couple portrait session", "2 photographers", "up to 2 hours", "one location", "100-300 photographs", "no travel fee within 50 km of Budapest"] },
  { titleLines: ["Ceremony & Celebration", "Photography Package"], description: "Coverage from the ceremony to the party, including group pictures and a brief couple portrait session.", price: "269.000. HUF", features: ["ceremony", "group pictures", "a brief couple portrait session", "reception", "party", "2 photographers", "up to 6 hours", "up to 2 locations", "400-800 photographs", "no travel fee within 50 km of Budapest"] },
  { titleLines: ["Full Wedding Day", "Package"], description: "Complete wedding-day coverage, from preparations to the party, including a full creative couple shoot.", price: "319.000. HUF", features: ["ceremony", "group pictures", "reception", "party", "preparations", "full creative couple shoot", "2 photographers", "up to 10 hours", "multiple locations", "600-1000 photographs", "no travel fee within 50 km of Budapest"] }
];

const weddingIncluded = [
  ["Free Consultation", "We get to know you and discuss your plans during a video call or personal meeting before preparing your tailored offer."],
  ["Quick Delivery", "Receive a sneak peek within one week and your complete wedding gallery within one month."],
  ["Private Online Gallery", "Your photographs are delivered digitally through a private online gallery, where you can view, download and share them."],
  ["High Quality Photos", "Every delivered photograph is carefully selected, professionally edited and provided in high resolution."]
];

const weddingApproach = [
  ["Natural Moments", "We document genuine expressions and interactions without turning your wedding into a series of poses."],
  ["Elegant Portraits", "We offer simple, relaxed direction to create polished couple and family portraits."],
  ["Unobtrusive Presence", "We stay attentive without taking over, allowing you to remain present throughout your celebration."]
];

const weddingProcess = [
  ["Send Your Date and Venue", "Tell us when and where your wedding will take place."],
  ["Plan Your Coverage", "We discuss your schedule, priorities and preferred package during a personal consultation."],
  ["Confirm Your Booking", "Accept the tailored offer and pay the agreed deposit to reserve the date."],
  ["Receive Your Gallery", "Your photographs are carefully selected, edited and delivered through a private online gallery."]
];

const weddingFaq = [
  ["Do you photograph weddings outside Budapest?", "Yes. We are based in Budapest and available for weddings throughout Hungary. There is no travel fee within 50 km of Budapest; for venues farther away, we will include any travel costs in your quote."],
  ["Are two photographers included?", "Yes. Our wedding photography packages include two photographers. This allows important moments, reactions and details to be documented from different perspectives throughout your coverage."],
  ["Can we customise a wedding photography package?", "Yes. The listed packages are starting points. After learning about your schedule, venue and priorities, we can tailor the coverage and optional services to your wedding."],
  ["Which parts of the wedding can you photograph?", "Depending on your chosen package, coverage can include preparations, the ceremony, family and group portraits, creative couple portraits, the reception, dinner and the party."],
  ["Do you offer analogue wedding photography?", "Yes. We can photograph selected moments on 35mm film alongside your digital wedding coverage. Analogue photography adds natural grain, rich tones and a nostalgic, beautifully imperfect character to your final collection."],
  ["Can we book a creative couple photoshoot separately?", "Yes. Creative couple portraits can be photographed during the wedding day or arranged as a separate pre-wedding or post-wedding session. We will help you choose the best option for your schedule and preferred setting."],
  ["Do you offer bridal boudoir photography?", "Yes. A bridal boudoir session can be added to your wedding photography package. It can take place during the preparations or as a separate, private studio session at Aether Art Space in Budapest."],
  ["What is your photography style?", "Our approach combines natural documentary photography with elegant, carefully composed portraits. We capture genuine moments as they unfold and provide relaxed direction when it helps create a stronger photograph."],
  ["How do we choose the right package?", "Send us your wedding date, venue and approximate schedule, together with the moments you would most like photographed. We will recommend the most suitable package and prepare a tailored offer."],
  ["How do we reserve our wedding date?", "Contact us to check availability and discuss your plans. Once the details and tailored offer are agreed, we will guide you through the steps required to confirm your booking."]
];

const weddingPackagesHu = [
  { titleLines: ["Szertartás", "fotózási csomag"], description: "A szertartás megörökítése a választott helyszínen, csoportképekkel és egy rövid páros portréfotózással.", price: "109.000 HUF", features: ["szertartás", "csoportképek", "rövid páros portréfotózás", "2 fotós", "legfeljebb 2 óra", "egy helyszín", "100–300 fénykép", "díjmentes utazás Budapest 50 km-es körzetében"] },
  { titleLines: ["Szertartás és ünneplés", "fotózási csomag"], description: "Fotózás a szertartástól a mulatságig, csoportképekkel és egy rövid páros portréfotózással.", price: "269.000 HUF", features: ["szertartás", "csoportképek", "rövid páros portréfotózás", "fogadás", "mulatság", "2 fotós", "legfeljebb 6 óra", "legfeljebb 2 helyszín", "400–800 fénykép", "díjmentes utazás Budapest 50 km-es körzetében"] },
  { titleLines: ["Egész napos esküvői", "fotózási csomag"], description: "A teljes esküvői napot lefedő csomag, amely az előkészületek kulisszák mögötti pillanatait és egy teljes kreatív páros fotózást is tartalmaz.", price: "319.000 HUF", features: ["szertartás", "csoportképek", "fogadás", "mulatság", "előkészületek", "teljes kreatív páros fotózás", "2 fotós", "legfeljebb 10 óra", "több helyszín", "600–1000 fénykép", "díjmentes utazás Budapest 50 km-es körzetében"] }
];

const weddingIncludedHu = [
  ["Ingyenes konzultáció", "Egy videóhívás vagy személyes találkozó során megismerünk benneteket és átbeszéljük a terveiteket, mielőtt elkészítjük személyre szabott ajánlatotokat."],
  ["Gyors átadás", "Egy héten belül küldünk egy előzetes válogatást, a teljes esküvői galériát pedig egy hónapon belül átadjuk."],
  ["Privát online galéria", "A fényképeket privát online galérián keresztül adjuk át, ahonnan megtekinthetitek, letölthetitek és megoszthatjátok őket."],
  ["Minőségi fényképek", "Minden átadott képet gondosan kiválasztunk, professzionálisan retusálunk és nagy felbontásban adunk át."]
];

const weddingApproachHu = [
  ["Természetes pillanatok", "Őszinte reakciókat és kapcsolatokat örökítünk meg anélkül, hogy az esküvőt beállított jelenetek sorozatává változtatnánk."],
  ["Elegáns portrék", "Egyszerű, nyugodt irányítással készítünk kifinomult páros és családi portrékat."],
  ["Diszkrét jelenlét", "Figyelünk a fontos pillanatokra, de nem vesszük át az irányítást, így végig jelen lehettek az ünneplésben."]
];

const weddingProcessHu = [
  ["Küldjétek el a dátumot és a helyszínt", "Írjátok meg, mikor és hol lesz az esküvőtök."],
  ["Tervezzük meg a fotózást", "Személyes konzultáción átbeszéljük az időbeosztást, a prioritásaitokat és a megfelelő csomagot."],
  ["Véglegesítsük a foglalást", "Fogadjátok el a személyre szabott ajánlatot, és fizessétek be az egyeztetett előleget a dátum lefoglalásához."],
  ["Megkapjátok a galériát", "A fényképeket gondosan kiválasztjuk, retusáljuk, majd privát online galérián keresztül adjuk át."]
];

const weddingFaqHu = [
  ["Budapesten kívül is vállaltok esküvőket?", "Igen. Magyarország egész területén vállalunk esküvőket. Budapest 50 km-es körzetében nem számítunk fel utazási díjat; az ezen kívüli helyszínek esetleges utazási költségeit előre feltüntetjük az ajánlatban."],
  ["Mindegyik csomaghoz jár két fotós?", "Igen. Esküvői fotózási csomagjaink két fotóst tartalmaznak, így a fontos pillanatokat, reakciókat és részleteket több nézőpontból is meg tudjuk örökíteni."],
  ["Személyre szabhatjuk a csomagot?", "Igen. A felsorolt csomagok kiindulópontok. Az időbeosztásotok, a helyszín és a prioritásaitok alapján a fotózást és az opcionális szolgáltatásokat az esküvőtökhöz igazítjuk."],
  ["Az esküvő mely részeit fotózzátok?", "A választott csomagtól függően az előkészületeket, a szertartást, a családi és csoportképeket, a kreatív páros portrékat, a fogadást, a vacsorát és a mulatságot is fotózhatjuk."],
  ["Vállaltok analóg esküvői fotózást?", "Igen. A digitális fotózás mellett kiválasztott pillanatokat 35 mm-es filmre is rögzíthetünk. Az analóg képek természetes szemcsézettséget, gazdag tónusokat és nosztalgikus, szépen tökéletlen karaktert adnak a kollekciótokhoz."],
  ["Foglalhatunk külön kreatív páros fotózást?", "Igen. A kreatív páros portrék készülhetnek az esküvő napján, illetve külön jegyes- vagy utólagos fotózás keretében is. Segítünk kiválasztani az időbeosztásotokhoz és a kívánt hangulathoz legjobban illő lehetőséget."],
  ["Vállaltok menyasszonyi boudoir fotózást?", "Igen. A menyasszonyi boudoir fotózás hozzáadható az esküvői csomaghoz, és történhet az előkészületek alatt vagy külön, privát stúdiófotózásként az aether art space-ben."],
  ["Milyen a fotózási stílusotok?", "A természetes dokumentarista fotózást elegáns, gondosan komponált portrékkal ötvözzük. Megörökítjük az őszinte pillanatokat, és nyugodt iránymutatást adunk, amikor az segít erősebb képet készíteni."],
  ["Hogyan válasszuk ki a megfelelő csomagot?", "Küldjétek el az esküvő dátumát, helyszínét és hozzávetőleges időbeosztását, valamint írjátok meg, mely pillanatokat szeretnétek leginkább megörökíteni. Ezek alapján a legmegfelelőbb csomagot ajánljuk."],
  ["Hogyan foglalhatjuk le az esküvő dátumát?", "Írjatok nekünk az elérhetőség ellenőrzéséhez és a tervek átbeszéléséhez. A részletek és a személyre szabott ajánlat elfogadása után végigvezetünk benneteket a foglalás véglegesítésén."]
];

Object.assign(weddingContent.hu, {
  hero: "Természetes, elegáns esküvői képek – a készülődéstől az utolsó táncig",
  intro: "Az esküvőket őszinte dokumentarista pillanatok és kifinomult, szerkesztői stílusú portrék egyensúlyával fotózzuk. Budapesten dolgozunk, és Magyarország egész területén elérhetők vagyunk, hogy megőrizzük az ünneplésetek hangulatát, érzelmeit és egyedi részleteit.",
  subIntro: "Rugalmas fotózás meghitt szertartásokhoz, egész napos esküvőkhöz és Magyarország bármely pontján tartott ünnepléshez.",
  glanceHeading: "Esküvői fotózás röviden", glanceIntro: "Rugalmas esküvői fotózás meghitt szertartásokhoz, ünneplésekhez és teljes esküvői napokhoz Budapesten és Magyarország egész területén.",
  glance: ["Minden csomaghoz két fotós jár", "Legfeljebb 10 óra esküvőnapi fotózás", "100–1000 retusált fénykép a csomagtól függően", "Előzetes válogatás egy héten belül", "Teljes privát galéria egy hónapon belül", "Az utazás díjmentes Budapest 50 km-es körzetében", "Digitális és analóg fotózás", "Személyes konzultáció után személyre szabott csomagok"],
  packagesHeading: "Esküvői fotózási csomagjaink", packagesIntro: "Esküvői fotózási csomagok meghitt szertartásokhoz, egész napos ünnepléshez, kreatív páros portrékhoz és esküvő utáni fotózásokhoz.",
  packageCards: weddingPackagesHu, includedHeading: "Minden esküvői csomag tartalmazza", included: weddingIncludedHu,
  buildHeading: "Állítsátok össze a fotózást", buildIntro: "Válasszatok egy esküvői fotózási csomagot, majd igazítsuk a lefedettséget az ünneplésetekhez. A konzultáción segítünk kiválasztani a legfontosabb pillanatokat és opcionális szolgáltatásokat.",
  coverage: [["Előkészületek", "Természetes kulisszák mögötti képek a reggeli készülődésről, az utolsó részletektől a szertartás előtti izgatott várakozásig.", "az egész napos esküvői csomag része"], ["Kreatív páros portrék", "Laza portréfotózás kettőtökről, személyes, intim és romantikus képekkel.", "az egész napos esküvői csomag része"], ["Szertartás", "Időtálló képek a fogadalmakról, az érzelmekről, a részletekről és azokról a csendes pillanatokról, amelyek igazán a tietek.", "minden csomag része"], ["Fogadás", "Meleg, őszinte képek a fogadásról, a köszöntésekről, a beszédekről, a vacsoráról, a dekorációról és az ünneplés hangulatáról.", "a szertartás és ünneplés csomagtól"], ["Családi és csoportportrék", "Gondosan komponált családi és vendégportrék, hogy minden fontos ember szerepeljen az emlékeitekben.", "minden csomag része"], ["Mulatság", "Energikus képek az esti ünneplésről, az első tánctól a táncparkettig, nevetéssel, mozgással és késő esti emlékekkel.", "a szertartás és ünneplés csomagtól"]],
  optionalHeading: "Opcionális fotózások", optionalIntro: "További fotózási lehetőségek, amelyek még személyesebbé teszik az esküvői kollekciótokat.",
  options: [["Jegyesfotózás", "Laza portréfotózás az esküvő előtt, amely természetes és romantikus képeket ad, miközben segít megszokni a kamera előtti közös szereplést. Válasszatok jelentőségteljes helyszínt, vagy csatlakozzatok hozzánk a budapesti stúdióban.", "bármely csomaghoz hozzáadható 59.000 HUF-ért"], ["Menyasszonyi boudoir fotózás", "Elegáns és intim menyasszonyi portréfotózás érzékeny, önbizalmat adó és kifinomult megközelítéssel. Történhet a helyszínen vagy külön stúdiófotózásként.", "bármely csomaghoz hozzáadható 59.000 HUF-ért"], ["Analóg esküvői fotózás", "Az analóg fényképek gazdag tónusokat és nosztalgikus hangulatot adnak, így intim, hiteles és szépen tökéletlen képek születnek.", "bármely csomaghoz hozzáadható 39.000 HUF-ért"], ["Polaroid fényképezőgép bérlése", "A vendégeitek spontán pillanatokat örökíthetnek meg, és instant emlékeket készíthetnek egy klasszikus fényképezőgéppel.", "bármely csomaghoz hozzáadható 59.000 HUF-ért"], ["Szelfisarok bérlése", "Önkiszolgáló fotósarok, ahol a vendégek fotós nélkül készíthetnek laza, játékos portrékat az ünneplés során.", "bármely csomaghoz hozzáadható 69.000 HUF-ért"]],
  photographersHeading: "Ismerjétek meg esküvői fotósainkat", photographersIntro: "Két különböző személyiség. Két eltérő nézőpont. Egy közös vízió. Más részleteket veszünk észre, és más pillanatokra reagálunk. Együtt gazdagabb, teljesebb történetet mesélünk el az esküvőtökről, miközben szabadon átélhetitek a napot.", photographers: [["Alexandra Kulcsár-Horváth", "Esküvői, portré- és lifestyle fotós", "Alexandra érzékeny, intuitív megközelítéssel fotóz, a természetes gesztusokra, személyes kapcsolatokra és a könnyen elszalasztható csendes pillanatokra figyelve."], ["Aczél Dániel Zoltán", "Fotós és az Aether Art Space alapítója", "Dániel a pontos kompozíciót és a kreatív világítást szerkesztői szemlélettel ötvözi. Digitális és analóg fotózásban egyaránt otthonosan mozog, így minden esküvői történetnek egyedi vizuális karaktert ad."]],
  approachHeading: "A hozzáállásunk az esküvő napjához", approachIntro: "Figyelmes fotózás, amely lehetővé teszi, hogy jelen legyetek a pillanatban.", approach: weddingApproachHu,
  testimonialHeading: "Vélemények", testimonialIntro: "Párok kedves szavai, akiket fotóztunk", testimonial: "Szandi fantasztikus munkát végzett az esküvőnkön. Már az első kapcsolatfelvételtől kezdve rugalmas, támogató és őszintén elkötelezett volt amellett, hogy minden gördülékenyen menjen. Több tervezési egyeztetés során együtt véglegesítettük a részleteket, és mindig azt éreztette velünk, hogy meghallgatnak bennünket, és magabiztosan dönthetünk.\n\nMagán a napon különösen nagyra értékeltük az időzítéssel, pózokkal és helyszínválasztással kapcsolatos ötleteit. Nyugodt kommunikációja és egyértelmű instrukciói segítettek ellazulni a kamera előtt, miközben olyan pillanatokat is megörökített, amelyekről észre sem vettük, hogy megtörténnek. A galéria természetes, érzelmes és igazán rólunk szól.\n\nSzandinál jobb fotóst nehéz lenne ajánlani annak a párnak, aki tehetséges és könnyen együttműködő fotóst keres.", testimonialName: "Martin és Chris",
  processHeading: "Hogyan foglaljátok le az esküvői fotózást?", processIntro: "Egyszerű, személyes folyamat az első üzenettől a végleges galériáig.", process: weddingProcessHu,
  faqHeading: "Esküvői fotózás – gyakori kérdések", faq: weddingFaqHu,
  formHeading: "Meséljetek az esküvőtökről", formIntro: "Állítsunk össze a terveitekhez illő fotózási csomagot", formBody: "Budapesten vagy Magyarország más részén tervezitek az esküvőtöket? Küldjétek el a dátumot, a helyszínt és néhány részletet az ünneplésről. Ellenőrizzük az elérhetőséget, és a terveitekhez igazított ajánlatot készítünk."
});

Object.assign(weddingContent.en, { packageCards: weddingPackages, includedHeading: "Included With Every Wedding Package", included: weddingIncluded, approach: weddingApproach, process: weddingProcess, faqHeading: "Wedding Photography FAQ", faq: weddingFaq });
Object.assign(weddingContent.de, {
  packageCards: [
  { titleLines: ["Zeremonie", "Fotografie-Paket"], description: "Fotos eurer Zeremonie an eurer Wunschlocation, Gruppenfotos und eine kurze Paarporträtsession.", price: "109.000 HUF", features: ["Zeremonie", "Gruppenfotos", "kurze Paarporträtsession", "2 Fotograf:innen", "bis zu 2 Stunden", "ein Ort", "100–300 Fotos", "Keine Anfahrtskosten im Umkreis von 50 km um Budapest"] },
  { titleLines: ["Zeremonie & Feier", "Fotografie-Paket"], description: "Begleitung von der Zeremonie bis zur Party, mit Gruppenfotos und einer kurzen Paarporträtsession.", price: "269.000 HUF", features: ["Zeremonie", "Gruppenfotos", "kurze Paarporträtsession", "Empfang", "Party", "2 Fotograf:innen", "bis zu 6 Stunden", "bis zu 2 Orte", "400–800 Fotos", "Keine Anfahrtskosten im Umkreis von 50 km um Budapest"] },
  { titleLines: ["Ganzer Hochzeitstag", "Paket"], description: "Eine umfassende Begleitung von den Vorbereitungen bis zur Party, inklusive eines vollständigen kreativen Paarshootings.", price: "319.000 HUF", features: ["Zeremonie", "Gruppenfotos", "Empfang", "Party", "Vorbereitungen", "vollständiges kreatives Paarshooting", "2 Fotograf:innen", "bis zu 10 Stunden", "mehrere Orte", "600–1.000 Fotos", "Keine Anfahrtskosten im Umkreis von 50 km um Budapest"] }
  ],
  includedHeading: "In jedem Hochzeitspaket enthalten",
  included: [["Kostenlose Beratung", "Wir lernen euch kennen und besprechen eure Pläne vor dem persönlichen Angebot."], ["Schnelle Lieferung", "Ein Sneak Peek kommt innerhalb einer Woche, die vollständige Galerie innerhalb eines Monats."], ["Private Online-Galerie", "Ihr erhaltet eure Bilder digital in einer privaten Galerie zum Ansehen, Herunterladen und Teilen."], ["Hochwertige Fotos", "Jedes Bild wird sorgfältig ausgewählt, professionell bearbeitet und hochauflösend geliefert."]],
  approach: [["Echte Momente", "Wir halten ehrliche Ausdrücke und Begegnungen fest, ohne eure Hochzeit in Posen zu verwandeln."], ["Elegante Porträts", "Mit ruhiger Anleitung entstehen stilvolle Porträts von euch und eurer Familie."], ["Unaufdringliche Präsenz", "Wir bleiben aufmerksam, ohne den Tag zu übernehmen, damit ihr ihn bewusst erleben könnt."]],
  process: [["Datum und Ort senden", "Schickt uns Datum und Ort eurer Hochzeit."], ["Begleitung planen", "In einem persönlichen Gespräch besprechen wir Ablauf, Prioritäten und Paket."], ["Buchung bestätigen", "Nehmt das Angebot an und zahlt die vereinbarte Anzahlung."], ["Galerie erhalten", "Eure Bilder werden ausgewählt, bearbeitet und in einer privaten Galerie geliefert."]],
  testimonial: "Szandi hat unseren Hochzeitstag großartig fotografiert. Von unserem ersten Kontakt an war sie flexibel, unterstützend und ehrlich daran interessiert, dass alles reibungslos abläuft. In mehreren Planungsgesprächen haben wir gemeinsam alle Details festgelegt, und sie gab uns stets das Gefühl, gehört zu werden und sicher entscheiden zu können.\n\nAm Tag selbst schätzten wir besonders ihre Ideen zu Timing, Posing und Bildkomposition. Ihre ruhige Kommunikation und klaren Anweisungen halfen uns, vor der Kamera zu entspannen. Gleichzeitig hielt sie Momente fest, von denen wir gar nicht bemerkt hatten, dass sie passierten. Die Galerie fühlt sich natürlich, emotional und ganz nach uns an.\n\nWir können Szandi jedem Paar, das eine talentierte und unkomplizierte Fotografin sucht, wärmstens empfehlen.",
  faqHeading: "FAQ zur Hochzeitsfotografie", faq: [["Fotografiert ihr auch außerhalb von Budapest?", "Ja. Wir begleiten Hochzeiten in ganz Ungarn. Im Umkreis von 50 km um Budapest berechnen wir keine Anfahrtskosten; für weiter entfernte Orte weisen wir mögliche Reisekosten vorab im Angebot aus."], ["Sind zwei Fotograf:innen in jedem Paket enthalten?", "Ja, jedes Hochzeitspaket umfasst zwei Fotograf:innen."], ["Können wir das Paket anpassen?", "Ja. Wir stimmen Umfang und Extras in einer persönlichen Beratung auf eure Feier ab."], ["Welche Teile des Hochzeitstags fotografiert ihr?", "Je nach Paket fotografieren wir Vorbereitungen, Zeremonie, Porträts, Empfang und Party."], ["Bietet ihr analoge Hochzeitsfotografie an?", "Ja. Ausgewählte Momente können zusätzlich auf 35-mm-Film entstehen."], ["Können wir ein separates Paarshooting buchen?", "Ja, als Engagement- oder After-Wedding-Shooting im Studio oder an einem passenden Ort."], ["Bietet ihr Bridal-Boudoir-Fotografie an?", "Ja, diese Session kann diskret zum Hochzeitspaket hinzugebucht werden."], ["Wie würdet ihr unseren Stil beschreiben?", "Natürliche Reportagefotografie kombiniert mit eleganten, sorgfältig komponierten Porträts."], ["Wie wählen wir das passende Paket?", "Schickt uns Datum, Ort und euren ungefähren Ablauf; danach empfehlen wir euch das passende Paket."], ["Wie reservieren wir unseren Hochzeitstermin?", "Schreibt uns zur Verfügbarkeitsprüfung. Nach Annahme des Angebots und der Anzahlung ist der Termin reserviert."]]
});

export const weddingImages = [
  { src: "/images/wix/wedding/wedding-01.jpg", width: 1500, height: 1000, alt: "Wedding photography in Hungary" },
  { src: "/images/wix/wedding/wedding-02.jpg", width: 1000, height: 1500, alt: "Wedding portrait" },
  { src: "/images/wix/wedding/wedding-03.jpg", width: 1000, height: 1500, alt: "Wedding ceremony photography" },
  { src: "/images/wix/wedding/wedding-04.jpg", width: 1000, height: 1500, alt: "Wedding couple portrait" },
  { src: "/images/wix/wedding/wedding-05.jpg", width: 1500, height: 1000, alt: "Wedding celebration" },
  { src: "/images/wix/wedding/wedding-06.jpg", width: 1000, height: 1500, alt: "Wedding photography detail" },
  { src: "/images/wix/wedding/wedding-07.jpg", width: 5561, height: 3707, alt: "Wedding reception photography" },
  { src: "/images/wix/wedding/wedding-08.jpg", width: 1000, height: 1500, alt: "Wedding portrait photography" }
];

export const weddingSecondTestimonial = {
  hu: {
    name: "Dóra és Ádám",
    text: "Először a jegyesfotózásunkon voltunk Alexandránál, aztán a kismama- és a családi képeinket is vele készítettük – és nem is volt kérdés, hogy újra őt választjuk. ❤️\n\nA fotózás mindig nagyon jó hangulatban telik: profi, kedves és közvetlen; úgy irányít, hogy közben egyáltalán nem érezzük magunkat feszengve. Pedig én egyáltalán nem szeretek kamera előtt lenni, nála mégis teljesen természetesen éreztem magam.\n\nNagyon hálásak vagyunk ezekért az emlékekért, és szívből ajánljuk mindenkinek, aki igazán szép, természetes és különleges képeket szeretne, akár teljesen egyedi, kreatív ötletekkel megvalósítva.\nHa valaki nem csak „szép fotókat”, hanem olyan képeket szeretne, amiknek tényleg történetük és hangulatuk van, akkor biztosan jó helyen jár.\nNekünk nagyon nehéz volt kiválasztani a kedvenceinket, mert szinte minden kép az lett. 🥰"
  },
  en: {
    name: "Dóra & Ádám",
    text: "We first visited Alexandra for our engagement shoot, and then she took our maternity and family photos too – there was no question that we would choose her again. ❤️\n\nThe shoots are always a wonderful experience: she is professional, kind and approachable, and guides us without ever making us feel awkward. I don't usually like being in front of the camera, yet with her I felt completely at ease.\n\nWe are so grateful for these memories and wholeheartedly recommend her to anyone who wants truly beautiful, natural and distinctive photographs, including unique creative ideas brought to life.\nIf you want more than just beautiful photos – images that really have a story and an atmosphere – you are in the right place.\nIt was so hard to choose our favourites because almost every picture became one. 🥰"
  },
  de: {
    name: "Dóra & Ádám",
    text: "Zum ersten Mal waren wir für unser Verlobungsshooting bei Alexandra, danach hat sie auch unsere Schwangerschafts- und Familienfotos gemacht – und es stand außer Frage, dass wir uns wieder für sie entscheiden würden. ❤️\n\nDie Shootings finden immer in einer wunderbaren Atmosphäre statt: Sie ist professionell, herzlich und offen und gibt uns so Anleitung, dass wir uns dabei nie unwohl fühlen. Obwohl ich normalerweise überhaupt nicht gern vor der Kamera stehe, habe ich mich bei ihr ganz natürlich gefühlt.\n\nWir sind für diese Erinnerungen sehr dankbar und empfehlen sie allen von Herzen, die sich wirklich schöne, natürliche und besondere Bilder wünschen – auch mit ganz individuellen kreativen Ideen.\nWer nicht nur schöne Fotos möchte, sondern Bilder, die wirklich eine Geschichte und eine besondere Stimmung haben, ist hier genau richtig.\nEs fiel uns sehr schwer, unsere Favoriten auszuwählen, denn fast jedes Bild wurde zu einem. 🥰"
  }
};

export const weddingSectionImages = {
  glance: { src: "/images/wedding-glance/couple-among-rocks.jpg", width: 6000, height: 4000, alt: "Bride and groom among rocks beneath a cloudy sky" },
  coverage: [
    { src: "/images/wedding/preparations-down15.webp", width: 1280, height: 854, alt: "Wedding preparations photography" },
    { src: "/images/wedding/creative-couple-up5.webp", width: 1280, height: 853, alt: "Creative couple wedding portrait" },
    { src: "/images/wix/wedding/source-sections/coverage-03.jpg", width: 1000, height: 1500, alt: "Wedding ceremony photography" },
    { src: "/images/wix/wedding/source-sections/coverage-04.png", width: 1000, height: 667, alt: "Wedding reception photography" },
    { src: "/images/wix/wedding/source-sections/coverage-05.png", width: 1000, height: 667, alt: "Wedding family portrait" },
    { src: "/images/wedding/party.webp", width: 1280, height: 853, alt: "Wedding party photography" }
  ],
  options: [
    { src: "/images/wix/wedding/source-sections/options-01.png", width: 1000, height: 667, alt: "Engagement photoshoot" },
    { src: "/images/wedding/bridal-boudoir-a7301180.webp", width: 1920, height: 1280, alt: "Bridal boudoir photography" },
    { src: "/images/wedding-analogue/film-strip.jpg", width: 5149, height: 3433, alt: "Black-and-white wedding portraits on Ilford film" },
    { src: "/images/wix/wedding/source-sections/options-04.png", width: 928, height: 522, alt: "Polaroid camera rental" },
    { src: "/images/wix/wedding/source-sections/options-05.jpg", width: 6240, height: 4160, alt: "Selfie corner rental" }
  ],
  alexandra: { src: "/images/wix/wedding/source-sections/photographer-alexandra.jpg", width: 5000, height: 3571, alt: "Alexandra Kulcsár-Horváth" },
  approach: [
    { src: "/images/wedding-natural/couple-close-up.jpg", width: 4000, height: 6000, alt: "Natural wedding moments" },
    { src: "/images/wix/wedding/source-sections/approach-02.jpg", width: 600, height: 600, alt: "Elegant wedding portraits" },
    { src: "/images/wix/wedding/source-sections/approach-03.jpg", width: 600, height: 600, alt: "Unobtrusive wedding photography" }
  ],
  testimonial: { src: "/images/wix/wedding/source-sections/testimonial.jpg", width: 1000, height: 1500, alt: "Wedding photography testimonial" }
};

export const weddingBridalBoudoirImages = [
  { src: "/images/wedding-bridal-boudoir/a7301084.webp", alt: "Bride in a layered white gown standing in a doorway" },
  { src: "/images/wedding-bridal-boudoir/a7301195.webp", alt: "White bridal heels beside a rose and scattered pearls" },
  { src: "/images/wedding-bridal-boudoir/a7301193.webp", alt: "Close-up of a lace bridal garter and pearl jewellery" },
  { src: "/images/wedding-bridal-boudoir/a7301164.webp", alt: "Bridal portrait on a bed beneath sheer curtains" },
  { src: "/images/wedding-bridal-boudoir/a7301151.webp", alt: "Bride holding a white rose beneath a veil" },
  { src: "/images/wedding-bridal-boudoir/a7301185.webp", alt: "Overhead bridal portrait with pearls and a white rose" },
  { src: "/images/wedding-bridal-boudoir/a7301119.webp", alt: "Bride in a white robe seated beneath sheer curtains" }
];

const privacySections = [
  ["Interpretation and Definitions", ["The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.", "For the purposes of this Privacy Policy:", "Account means a unique account created for You to access our Service or parts of our Service.", "Affiliate means an entity that controls, is controlled by or is under common control with a party, where \"control\" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.", "Company (referred to as either \"the Company\", \"We\", \"Us\" or \"Our\" in this Agreement) refers to aether art space, Budapest, Tátra utca 29b.", "Cookies are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.", "Country refers to: Hungary", "Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.", "Personal Data is any information that relates to an identified or identifiable individual.", "Service refers to the Website.", "Service Provider means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.", "Usage Data refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).", "Website refers to aether art space, accessible from https://studioaether.com", "You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable."]],
  ["Collecting and Using Your Personal Data", ["While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: Email address.", "Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.", "When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data. We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device."]],
  ["Tracking Technologies and Cookies", ["We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze the Service.", "Cookies or Browser Cookies. A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service.", "Web Beacons. Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company to count users who have visited those pages or opened an email and for other related website statistics.", "Cookies can be Persistent or Session Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close your web browser.", "Necessary / Essential Cookies — Session Cookies administered by Us; essential to provide services available through the Website and enable you to use some of its features.", "Cookies Policy / Notice Acceptance Cookies — Persistent Cookies administered by Us; identify if users have accepted the use of cookies on the Website.", "Functionality Cookies — Persistent Cookies administered by Us; allow us to remember choices You make when You use the Website, such as language preference."]],
  ["Use of Your Personal Data", ["The Company may use Personal Data to provide and maintain our Service, including to monitor usage; manage Your Account; perform a contract; contact You by email, telephone calls, SMS or equivalent electronic communication; provide news, special offers and general information unless You have opted out; manage Your requests; conduct business transfers; and analyze usage trends and improve the Service, products, services, marketing and your experience.", "We may share Your personal information with Service Providers to monitor and analyze the use of our Service and to contact You; in connection with business transfers; with affiliates; with business partners to offer products, services or promotions; with other users when You share information in public areas; and with Your consent."]],
  ["Retention of Your Personal Data", ["The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with legal obligations, resolve disputes, and enforce legal agreements and policies.", "The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when used to strengthen security or improve functionality, or when legally required for longer periods."]],
  ["Transfer of Your Personal Data", ["Your information, including Personal Data, is processed at the Company's operating offices and in other places where the parties involved in processing are located. This means that information may be transferred to and maintained on computers outside of Your state, province, country or other governmental jurisdiction where data protection laws may differ.", "Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy."]],
  ["Delete Your Personal Data", ["You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.", "You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, or by contacting Us to request access to, correct, or delete any personal information that You have provided to Us.", "Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so."]],
  ["Disclosure of Your Personal Data", ["Business Transactions: If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.", "Law enforcement: Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities.", "Other legal requirements: The Company may disclose Your Personal Data in the good faith belief that such action is necessary to comply with a legal obligation, protect and defend the rights or property of the Company, prevent or investigate possible wrongdoing, protect the personal safety of Users or the public, or protect against legal liability."]],
  ["Security of Your Personal Data", ["The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security."]],
  ["Children's Privacy", ["Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected information from anyone under 13 without verification of parental consent, We take steps to remove it from our servers."]],
  ["Links to Other Websites", ["Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services."]],
  ["Changes to this Privacy Policy", ["We may update Our Privacy Policy from time to time by posting the new Privacy Policy on this page. We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective, and update the Last updated date at the top of this Privacy Policy. Changes are effective when they are posted on this page."]],
  ["Contact Us", ["If you have any questions about this Privacy Policy, You can contact us by email: photostudio.aether@gmail.com"]]
];

const privacySectionsHu = [
  ["Értelmezés és fogalommeghatározások", ["A nagy kezdőbetűvel írt kifejezések jelentését az alábbiakban határozzuk meg. A fogalmak jelentése az egyes és a többes számú használat esetén is azonos.", "Jelen adatkezelési tájékoztató alkalmazásában:", "A fiók a szolgáltatásunk vagy annak egyes részei eléréséhez létrehozott egyedi fiók.", "A kapcsolt vállalkozás olyan gazdasági társaság, amely valamely felet ellenőrzi, amely felett valamely fél ellenőrzést gyakorol, vagy amely valamely féllel közös irányítás alatt áll.", "A társaság, illetve az „aether art space”, „mi”, „minket” és „miénk” kifejezések az aether art space-re, Budapest, Tátra utca 29b címre utalnak.", "A sütik olyan kis fájlok, amelyeket a weboldal helyez el a számítógépeden, mobileszközödön vagy más eszközödön, és amelyek többek között böngészési adatokat tárolhatnak.", "Az ország: Magyarország.", "Az eszköz a szolgáltatás elérésére alkalmas eszköz, például számítógép, mobiltelefon vagy táblagép.", "A személyes adat az azonosított vagy azonosítható természetes személyhez kapcsolódó bármely információ.", "A szolgáltatás a weboldalt jelenti.", "A szolgáltató az a természetes vagy jogi személy, aki a társaság nevében adatokat kezel, illetve a szolgáltatás biztosítását, teljesítését vagy elemzését segíti.", "A használati adatok automatikusan gyűjtött adatok, például egy oldal megtekintésének időtartama.", "A weboldal az aether art space, amely a https://studioaether.com címen érhető el.", "A felhasználó a szolgáltatást elérő vagy használó természetes személyt, illetve az őt megbízó társaságot vagy más jogi személyt jelenti."]],
  ["Személyes adatok gyűjtése és felhasználása", ["A szolgáltatás használata során bizonyos, azonosításra alkalmas adatokat kérhetünk, amelyekkel kapcsolatba léphetünk veled vagy azonosíthatunk téged. Ilyen adat lehet többek között az e-mail-cím.", "A használati adatokat a szolgáltatás igénybevétele során automatikusan gyűjtjük. Ide tartozhat például az IP-cím, a böngésző típusa és verziója, a megtekintett oldalak, a látogatás időpontja és időtartama, valamint egyéb diagnosztikai adat.", "Mobileszközről történő hozzáférés esetén további technikai adatokat is gyűjthetünk, például az eszköz típusát, egyedi azonosítóját, IP-címét, operációs rendszerét és mobilböngészőjét."]],
  ["Nyomkövetési technológiák és sütik", ["Sütiket és hasonló nyomkövetési technológiákat használunk a szolgáltatás működésének, használatának és fejlesztésének támogatására.", "A sütik olyan kis fájlok, amelyeket az eszközödön helyezünk el. A böngésződ beállításaiban letilthatod őket, azonban ez a szolgáltatás egyes részeinek használatát korlátozhatja.", "Webjelzőket és hasonló technológiákat is használhatunk az oldalak és e-mailek használatának mérésére.", "Az állandó sütik az eszközödön maradnak, amíg törlöd őket, a munkamenet-sütik pedig a böngésző bezárásakor törlődnek.", "Szükséges sütik: a weboldal alapvető működéséhez és funkcióinak használatához szükséges munkamenet-sütik.", "Sütielfogadási sütik: annak megjegyzésére szolgálnak, hogy elfogadtad-e a sütik használatát.", "Funkcionális sütik: például a nyelvi beállítások megjegyzését teszik lehetővé."]],
  ["Személyes adataid felhasználása", ["A társaság a személyes adatokat a szolgáltatás biztosítására és fenntartására, a használat figyelésére, a foglalások kezelésére, a megkeresések megválaszolására, a szolgáltatással kapcsolatos tájékoztatás küldésére, valamint a szolgáltatás és a felhasználói élmény fejlesztésére használhatja.", "Személyes adataidat megoszthatjuk szolgáltatókkal a szolgáltatás működtetése és elemzése érdekében, jogszabályi vagy üzleti okból, illetve az általad adott hozzájárulás alapján."]],
  ["Személyes adatok megőrzése", ["Személyes adataidat csak addig őrizzük meg, ameddig az adatkezelési célok teljesítéséhez szükséges, illetve ameddig jogi kötelezettségeink, jogviták rendezése vagy megállapodások érvényesítése ezt indokolja.", "A használati adatokat általában rövidebb ideig őrizzük meg, kivéve, ha biztonsági vagy működési okból, illetve jogszabály alapján hosszabb megőrzés szükséges."]],
  ["Személyes adatok továbbítása", ["Adataidat az adatkezelésben részt vevő felek működési helyein és más olyan helyeken kezelhetjük, ahol az adatvédelmi szabályok eltérhetnek. A szolgáltatás használatával és adataid megadásával elfogadod az ilyen továbbítást.", "Minden észszerűen elvárható lépést megteszünk adataid biztonságos, jelen tájékoztatóval összhangban történő kezeléséért."]],
  ["Személyes adatok törlése", ["Jogod van kérni a rólad gyűjtött személyes adatok törlését, illetve segítséget kérni azok törléséhez.", "Adataidhoz való hozzáférést, azok helyesbítését vagy törlését bármikor kérheted a fiókodon keresztül, ha rendelkezel ilyennel, vagy az alábbi elérhetőségen.", "Bizonyos adatokat jogszabályi kötelezettség vagy jogszerű adatkezelési alap miatt továbbra is meg kell őriznünk."]],
  ["Személyes adatok közzététele", ["Egyesülés, felvásárlás vagy eszközértékesítés esetén a személyes adatok átkerülhetnek az ügyletben részt vevő félhez. Erről az adatkezelés változása előtt tájékoztatást adunk.", "Jogszabály alapján vagy hatósági megkeresésre kötelesek lehetünk személyes adatokat átadni.", "Személyes adatokat akkor is átadhatunk, ha ez jogi kötelezettség teljesítéséhez, jogaink vagy tulajdonunk védelméhez, jogellenes cselekmény megelőzéséhez vagy a felhasználók biztonságához szükséges."]],
  ["Személyes adataid biztonsága", ["Személyes adataid biztonsága fontos számunkra, azonban az internetes továbbítás és az elektronikus tárolás egyetlen módszere sem garantál teljes biztonságot. Igyekszünk üzletileg elfogadható eszközökkel védeni adataidat, de abszolút biztonságot nem tudunk garantálni."]],
  ["Gyermekek adatainak védelme", ["Szolgáltatásunk nem irányul 13 év alatti személyekhez, és tudatosan nem gyűjtünk tőlük azonosításra alkalmas adatokat. Ha tudomásodra jut, hogy gyermek személyes adatot adott meg, kérjük, jelezd nekünk. Ellenőrzött szülői hozzájárulás nélkül gyűjtött adat esetén intézkedünk annak törléséről."]],
  ["Más weboldalakra mutató hivatkozások", ["A szolgáltatás harmadik felek által üzemeltetett weboldalakra mutató hivatkozásokat tartalmazhat. Ezekre kattintva az adott fél weboldalára kerülsz. Javasoljuk, hogy tekintsd át az érintett weboldalak adatkezelési tájékoztatóit; azok tartalmáért és gyakorlatáért nem vállalunk felelősséget."]],
  ["Az adatkezelési tájékoztató módosítása", ["Az adatkezelési tájékoztatót időről időre módosíthatjuk. A módosításokat ezen az oldalon tesszük közzé, és szükség esetén e-mailben vagy jól látható értesítésben is jelezzük. A módosítások közzétételkor lépnek hatályba."]],
  ["Kapcsolat", ["Ha kérdésed van az adatkezelési tájékoztatóval kapcsolatban, e-mailben léphetsz velünk kapcsolatba: photostudio.aether@gmail.com"]]
];

const currentPrivacySections = [
  ["Data controller and scope", ["aether art space, Budapest, Tátra utca 29b. is the controller for personal data processed through this website. You can contact us at photostudio.aether@gmail.com.", "The studio location for appointments is Lónyay utca 60., 1093 Budapest. This notice applies to studioaether.com, contact requests sent through the website, and bookings started from this website."]],
  ["Data we process and why", ["When you contact us, we process the name, email address, and message you provide so we can answer your enquiry. The legal basis is taking steps at your request before entering into a contract, or our legitimate interest in responding to business enquiries.", "When you make a booking, the booking is completed in Cal.com. The information you submit there is used to arrange and manage your appointment and related customer communication. The legal basis is performance of a contract or taking steps at your request before entering into one.", "Our web host and security systems may process limited technical information such as IP address, browser and server-log data to deliver the website, prevent abuse, and keep it secure. The legal basis is our legitimate interest in operating a secure website."]],
  ["Service providers and external links", ["We use Web3Forms to receive messages submitted through the website contact form and Cal.com to provide online booking. These providers process information under their own privacy terms and may process data outside the European Economic Area using the safeguards described in their documentation.", "Links to social-media profiles, Google Maps, and other external websites are governed by the privacy notices of those services. We do not control their data processing."]],
  ["Cookies and analytics", ["The website stores a small preference cookie only when you make a cookie choice. It records whether optional analytics and advertising storage is allowed and is kept for up to 180 days.", "If Google measurement tags are enabled for the site, they are configured with analytics and advertising storage denied by default. Google tags can send cookieless measurement requests before you make a choice or after you choose “Only necessary”; analytics and advertising storage remain denied in those states. “Allow ad measurement” permits advertising storage and ad user data, while analytics storage and ad personalization remain denied. “Accept all” also permits analytics storage and ad personalization. Form conversion events are recorded only when analytics or ad measurement is allowed, and do not include your name, email address, or message. You can change this choice at any time using Cookie settings in the footer."]],
  ["Retention and security", ["We keep contact and booking-related information only for as long as needed to handle the request, provide the service, resolve a dispute, or meet a legal record-keeping obligation. Technical logs are retained for the period needed for security and operations. Service providers may apply their own retention periods.", "We use reasonable technical and organisational measures to protect personal data. No internet transmission or storage system can be guaranteed to be completely secure."]],
  ["Your rights", ["Subject to applicable law, you may request access to, correction, deletion, restriction of, or objection to the processing of your personal data. Where processing is based on consent, you may withdraw that consent at any time. You may also request portability where it applies.", "To exercise a right, email photostudio.aether@gmail.com. You also have the right to lodge a complaint with the Hungarian supervisory authority, the National Authority for Data Protection and Freedom of Information (NAIH)."]],
  ["Changes to this notice", ["We may update this notice when our practices or legal obligations change. The latest version will always be published on this page."]]
];

const currentPrivacySectionsHu = [
  ["Adatkezelő és hatály", ["A weboldalon keresztül kezelt személyes adatok adatkezelője az aether art space, Budapest, Tátra utca 29b. Elérhetőségünk: photostudio.aether@gmail.com.", "Az időponttal látogatható stúdió címe: 1093 Budapest, Lónyay utca 60. A tájékoztató a studioaether.com weboldalra, az oldalon küldött kapcsolatfelvételi üzenetekre és az innen indított foglalásokra vonatkozik."]],
  ["Milyen adatokat kezelünk és miért", ["Kapcsolatfelvételkor az általad megadott nevet, e-mail-címet és üzenetet kezeljük, hogy válaszolni tudjunk a megkeresésedre. Ennek jogalapja a szerződéskötést megelőző, kérésedre tett lépés, illetve jogos érdekünk az üzleti megkeresések megválaszolásában.", "Foglaláskor a foglalás a Cal.com rendszerében történik. Az ott megadott adatokat az időpont megszervezésére, kezelésére és a kapcsolódó ügyfélkommunikációra használjuk. Ennek jogalapja a szerződés teljesítése vagy a szerződéskötést megelőző, kérésedre tett lépés.", "A tárhelyszolgáltatás és a biztonsági rendszerek korlátozott technikai adatokat – például IP-címet, böngésző- és szervernapló-adatokat – kezelhetnek a weboldal működtetése, a visszaélések megelőzése és a biztonság érdekében. Ennek jogalapja a biztonságos weboldal üzemeltetéséhez fűződő jogos érdekünk."]],
  ["Szolgáltatók és külső hivatkozások", ["A weboldal kapcsolatfelvételi űrlapján küldött üzenetek fogadásához a Web3Forms, az online foglaláshoz a Cal.com szolgáltatását használjuk. Ezek a szolgáltatók saját adatvédelmi feltételeik szerint kezelik az adatokat, és az adatokat az Európai Gazdasági Térségen kívül is kezelhetik a dokumentációjukban ismertetett garanciák mellett.", "A közösségi média profilokra, a Google Térképre és más külső oldalakra mutató hivatkozások esetén az adott szolgáltatás saját adatvédelmi tájékoztatója érvényes; azok adatkezelését nem irányítjuk."]],
  ["Sütik és analitika", ["A weboldal csak akkor tárol egy kis beállítási sütit, amikor sütiválasztást teszel. Ez azt rögzíti, hogy engedélyezted-e az opcionális analitikai és hirdetési tárhelyet; a süti legfeljebb 180 napig marad meg.", "Ha a weboldalon Google mérési címkék vannak bekapcsolva, az analitikai és hirdetési tárhely alapértelmezetten tiltott. A Google-címkék a választás előtt és a „Csak szükséges” beállítás mellett is küldhetnek sütimentes mérési kéréseket; az analitikai és hirdetési tárolás ilyenkor tiltott marad. A „Hirdetésmérések engedélyezése” engedélyezi a hirdetési tárolást és a hirdetési felhasználói adatokat, az analitikai tárolás és a személyre szabás azonban tiltott marad. Az „Összes elfogadása” az analitikát és a hirdetések személyre szabását is engedélyezi. Az űrlapok konverziós eseményeit csak analitikai vagy hirdetésmérési engedéllyel rögzítjük, név, e-mail-cím és üzenet nélkül. A választásodat a láblécben található Süti beállítások segítségével bármikor módosíthatod."]],
  ["Megőrzés és biztonság", ["A kapcsolatfelvételhez és foglaláshoz kapcsolódó adatokat csak addig őrizzük meg, ameddig a megkeresés kezeléséhez, a szolgáltatás nyújtásához, jogvita rendezéséhez vagy jogszabályi nyilvántartási kötelezettség teljesítéséhez szükséges. A technikai naplóadatokat a biztonsághoz és üzemeltetéshez szükséges ideig őrizzük. A szolgáltatók saját megőrzési időt alkalmazhatnak.", "Ésszerű technikai és szervezési intézkedéseket alkalmazunk a személyes adatok védelmére. Az internetes adatátvitel és adattárolás teljes biztonsága azonban nem garantálható."]],
  ["A jogaid", ["Az alkalmazandó jogszabályok szerint kérheted személyes adataidhoz való hozzáférést, azok helyesbítését, törlését, kezelésük korlátozását, és tiltakozhatsz az adatkezelés ellen. Hozzájáruláson alapuló adatkezelés esetén a hozzájárulásodat bármikor visszavonhatod. Ahol ez alkalmazható, kérheted az adathordozhatóságot is.", "Jogod gyakorlásához írj a photostudio.aether@gmail.com címre. Panaszt tehetsz a magyar felügyeleti hatóságnál, a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH) is."]],
  ["A tájékoztató módosítása", ["A tájékoztatót módosíthatjuk, ha adatkezelési gyakorlatunk vagy jogi kötelezettségeink változnak. A mindenkori aktuális változatot ezen az oldalon tesszük közzé."]]
];

export const legalContent = {
  en: { lastUpdated: "Last updated: November 4, 2026", intro: "This Privacy Policy explains how aether art space processes personal data when you use this website, contact us, or start a booking. It also explains the choices and rights available to you.", sections: [...privacySections.slice(0, 0), ...currentPrivacySections] },
  hu: { lastUpdated: "Frissítve: 2026. november 4.", intro: "Ez az adatkezelési tájékoztató bemutatja, hogyan kezeli az aether art space a személyes adatokat a weboldal használata, a kapcsolatfelvétel és a foglalás indítása során. A rendelkezésedre álló választási lehetőségeket és jogaidat is ismerteti.", sections: [...privacySectionsHu.slice(0, 0), ...currentPrivacySectionsHu] }
};

legalContent.de = {
  lastUpdated: "Zuletzt aktualisiert: 4. November 2026",
  intro: "Diese Datenschutzerklärung erläutert, wie aether art space personenbezogene Daten verarbeitet, wenn du diese Website nutzt, uns kontaktierst oder eine Buchung startest. Sie beschreibt auch deine Wahlmöglichkeiten und Rechte.",
  sections: [
    ["Verantwortlicher und Geltungsbereich", ["Verantwortlich für die Verarbeitung personenbezogener Daten über diese Website ist aether art space, Budapest, Tátra utca 29b. Du erreichst uns unter photostudio.aether@gmail.com.", "Der Studiostandort für vereinbarte Termine ist Lónyay utca 60., 1093 Budapest. Diese Erklärung gilt für studioaether.com, Kontaktanfragen über die Website und Buchungen, die hier gestartet werden."]],
    ["Welche Daten wir verarbeiten und warum", ["Wenn du uns kontaktierst, verarbeiten wir deinen Namen, deine E-Mail-Adresse und deine Nachricht, um dir zu antworten. Rechtsgrundlage ist die Durchführung vorvertraglicher, auf deine Anfrage hin ergriffener Maßnahmen oder unser berechtigtes Interesse an der Beantwortung geschäftlicher Anfragen.", "Bei einer Buchung wird der Termin in Cal.com abgeschlossen. Die dort eingegebenen Daten verwenden wir zur Organisation und Verwaltung deines Termins sowie für die damit verbundene Kundenkommunikation. Rechtsgrundlage ist die Vertragserfüllung oder die Durchführung vorvertraglicher, auf deine Anfrage hin ergriffener Maßnahmen.", "Hosting- und Sicherheitssysteme können begrenzte technische Daten wie IP-Adresse, Browser- und Serverprotokolldaten verarbeiten, um die Website bereitzustellen, Missbrauch zu verhindern und sie zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse am sicheren Betrieb der Website."]],
    ["Dienstleister und externe Links", ["Für Kontaktformulare nutzen wir Web3Forms, für Online-Buchungen Cal.com. Diese Anbieter verarbeiten Daten nach ihren eigenen Datenschutzbestimmungen und können Daten außerhalb des Europäischen Wirtschaftsraums unter den in ihrer Dokumentation beschriebenen Schutzmaßnahmen verarbeiten.", "Links zu sozialen Netzwerken, Google Maps und anderen Websites unterliegen den Datenschutzbestimmungen der jeweiligen Anbieter. Auf deren Datenverarbeitung haben wir keinen Einfluss."]],
    ["Cookies und Analyse", ["Die Website speichert ein kleines Präferenz-Cookie, wenn du eine Cookie-Auswahl triffst. Es hält fest, ob optionale Analyse- und Werbespeicherung erlaubt ist, und bleibt bis zu 180 Tage gespeichert.", "Falls Google-Mess-Tags auf der Website aktiviert sind, ist die Analyse- und Werbespeicherung standardmäßig deaktiviert. Google-Tags können vor deiner Auswahl oder bei „Nur notwendige“ Messanfragen ohne Cookies senden; Analyse- und Werbespeicherung bleiben dabei deaktiviert. „Anzeigenmessung erlauben“ erlaubt Werbespeicherung und Werbenutzerdaten, während Analysespeicherung und Anzeigenpersonalisierung deaktiviert bleiben. „Alle akzeptieren“ erlaubt zusätzlich Analysespeicherung und Anzeigenpersonalisierung. Formular-Konversionsereignisse werden nur bei erlaubter Analyse oder Anzeigenmessung und ohne Namen, E-Mail-Adresse oder Nachricht erfasst. Diese Auswahl kannst du jederzeit über die Cookie-Einstellungen in der Fußzeile ändern."]],
    ["Aufbewahrung und Sicherheit", ["Wir bewahren Kontakt- und Buchungsdaten nur so lange auf, wie es für die Bearbeitung, die Leistungserbringung, Streitigkeiten oder gesetzliche Pflichten erforderlich ist.", "Wir treffen angemessene technische und organisatorische Maßnahmen zum Schutz deiner Daten. Eine vollständige Sicherheit im Internet kann jedoch nicht garantiert werden."]],
    ["Deine Rechte", ["Du kannst unter den gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung oder Widerspruch verlangen. Bei Verarbeitung auf Grundlage einer Einwilligung kannst du diese jederzeit widerrufen. Soweit anwendbar, kannst du außerdem die Übertragbarkeit deiner Daten verlangen.", "Schreib dazu an photostudio.aether@gmail.com. Außerdem kannst du dich bei der ungarischen Datenschutzaufsicht, der Nationalen Behörde für Datenschutz und Informationsfreiheit (NAIH), beschweren."]],
    ["Änderungen dieser Erklärung", ["Wir können diese Erklärung aktualisieren, wenn sich unsere Praxis oder rechtliche Pflichten ändern. Die aktuelle Fassung wird immer auf dieser Seite veröffentlicht."]]
  ]
};

export const homeImages = {
  hero: { source: "/wix-recovered/hero-main-people.jpg", src: "/hero-main-people.jpg", width: 5750, height: 3833, alt: "aether art space photo studio in Budapest" },
  icon: { src: "/images/wix/jpg/logo-icon.jpg", width: 450, height: 436, alt: "aether art space logo icon" },
  features: [
    { src: "/images/wix/reference/feature-studio.jpg", alt: "photostudio interior" },
    { src: "/images/wix/reference/feature-camera.jpg", alt: "analogue camera for rent" },
    { src: "/images/wix/reference/feature-furniture.jpg", alt: "studio furniture" },
    { src: "/images/wix/reference/feature-clothes.jpg", alt: "clothes and accessories for photoshoots" },
    { src: "/images/wix/reference/feature-props.jpg", alt: "photo studio props" },
    { src: "/images/wix/reference/feature-extras.jpg", alt: "extras available in the photostudio" }
  ],
  creatingArt: [
    { source: "/images/galleries/home-showcase/01-creating-art-01.jpg", src: "/images/galleries/home-showcase/01-creating-art-01.jpg", width: 1000, height: 1500, alt: "Studio reception" },
    { source: "/images/galleries/home-showcase/02-creating-art-02.jpg", src: "/images/galleries/home-showcase/02-creating-art-02.jpg", width: 1000, height: 1500, alt: "Framed work in the studio" },
    { source: "/images/galleries/home-showcase/03-creating-art-03.jpg", src: "/images/galleries/home-showcase/03-creating-art-03.jpg", width: 1000, height: 1500, alt: "Camera collection" },
    { source: "/images/galleries/home-showcase/04-creating-art-04.jpg", src: "/images/galleries/home-showcase/04-creating-art-04.jpg", width: 1000, height: 1500, alt: "Make-up desk" },
    { source: "/images/galleries/home-showcase/05-creating-art-05.jpg", src: "/images/galleries/home-showcase/05-creating-art-05.jpg", width: 1000, height: 1500, alt: "Creative work in the studio" }
  ],
  artists: [
    { src: "/images/wix/reference/artist-photographers.jpg", width: 362, height: 362, alt: "resident photographer", altHu: "rezidens fotós", altDe: "ansässige:r Fotograf:in" },
    { src: "/images/wix/reference/artist-models.jpg", width: 362, height: 362, alt: "resident photomodel", altHu: "rezidens fotómodell", altDe: "ansässiges Fotomodel" },
    { src: "/images/wix/reference/artist-makeup.jpg", width: 362, height: 362, alt: "resident make-up artist", altHu: "rezidens sminkes", altDe: "ansässige:r Make-up-Artist" },
    { src: "/images/wix/reference/artist-stylists.jpg", width: 362, height: 362, alt: "resident stylist", altHu: "rezidens stylist", altDe: "ansässige:r Stylist:in" }
  ],
  photographers: [
    { src: "/images/wix/reference/service-commercial.jpg", width: 300, height: 298, alt: "commercial and product photography" },
    { src: "/images/wix/reference/service-corporate.jpg", width: 300, height: 298, alt: "corporate and event photography" },
    { src: "/images/wix/reference/service-portrait.jpg", width: 300, height: 298, alt: "business and casual portrait photography" },
    { src: "/images/wix/reference/service-fitness.jpg", width: 300, height: 298, alt: "fitness and yoga photography" },
    { src: "/images/wix/reference/service-glamour.jpg", width: 300, height: 298, alt: "glamour and boudoir photography" },
    { src: "/images/wix/reference/service-models.jpg", width: 300, height: 298, alt: "model digitals and portfolio photography" },
    { src: "/images/home-wedding/couple-portrait.jpg", width: 4000, height: 6000, objectPosition: "50% 25%", alt: "Wedding couple looking at each other outdoors", altHu: "Egymásra néző esküvői pár a szabadban", altDe: "Brautpaar blickt sich im Freien an" }
  ],
  booking: [
    { src: "/images/wix/reference/booking-photo-studio.jpg", width: 640, height: 382, alt: "aether photo studio interior", altHu: "az aether fotóstúdió belső tere", altDe: "Innenraum des aether-Fotostudios" },
    { src: "/images/wix/reference/booking-selfie-studio.jpg", width: 640, height: 382, alt: "aether selfie studio", altHu: "az aether szelfi stúdió", altDe: "aether Selfie-Studio" },
    { src: "/images/wix/reference/booking-contact.jpg", width: 640, height: 382, alt: "photoshoot in the aether studio", altHu: "fotózás az aether stúdióban", altDe: "Fotoshooting im aether-Studio" }
  ]
};

const replaceGallery = (target, source) => {
  target.splice(0, target.length, ...source);
  return target;
};

replaceGallery(studioGalleryImages, managedGalleries.studio || []);
replaceGallery(homeImages.creatingArt, managedGalleries["home-showcase"] || homeImages.creatingArt);
replaceGallery(selfieImages.gallery, managedGalleries.selfie || []);
replaceGallery(propsImages.wardrobe, managedGalleries["props-wardrobe"] || []);
replaceGallery(propsImages.wardrobeFree, managedGalleries["props-wardrobe-free"] || []);
replaceGallery(propsImages.collection, managedGalleries["props-collection"] || []);
replaceGallery(propsImages.furniture, managedGalleries["props-furniture"] || []);
replaceGallery(mentoringImages.digital, managedGalleries["mentoring-digital"] || []);
replaceGallery(mentoringImages.analogue, managedGalleries["mentoring-analogue"] || []);
replaceGallery(seasonalImages.photoshoot, managedGalleries["christmas-photoshoot"] || []);
replaceGallery(seasonalImages.studioGallery, managedGalleries["christmas-studio"] || []);
replaceGallery(weddingImages, managedGalleries.wedding || []);
replaceGallery(specialImages.glamour, managedGalleries.glamour || []);
replaceGallery(specialImages.models, managedGalleries["model-digitals"] || []);
replaceGallery(specialImages.pet, managedGalleries.pet || []);
replaceGallery(serviceImages.commercial, managedGalleries.commercial || []);
replaceGallery(serviceImages.portrait, managedGalleries.portrait || []);
replaceGallery(serviceImages.fitness, managedGalleries.fitness || []);
replaceGallery(corporateGalleryImages, managedGalleries.corporate || []);

// Managed galleries can contain more images than the legacy caption lists. Keep every
// German lightbox item localized rather than falling back to English metadata.
for (const [key, images] of Object.entries(propsImages)) {
  const captions = propsCaptions[key] || (propsCaptions[key] = []);
  while (captions.length < images.length) {
    const wardrobe = key.startsWith("wardrobe");
    captions.push(propsCaption(wardrobe ? "Outfit oder Accessoire" : key === "furniture" ? "Möbelstück" : "Requisite", wardrobe && key === "wardrobe" ? "Im Studio mietbar." : "Kostenlos im Studio nutzbar.", wardrobe && key === "wardrobe" ? "5.000–9.000 HUF pro Buchung" : ""));
  }
}

const photographersGrid = managedGalleries["photographers-grid"] || [];
residentArtistImages.photographers.daniel = photographersGrid[0] || residentArtistImages.photographers.daniel;
residentArtistImages.photographers.alexandra = photographersGrid[1] || residentArtistImages.photographers.alexandra;

// Keep legacy content blocks consistent until they are fully migrated to structured, localized fields.
const copyFixes = [
  ["studió", "stúdió"],
  ["Studió", "Stúdió"],
  ["studiós", "stúdiós"],
  ["15.000.Ft", "15.000 Ft"],
  ["8.000.Ft", "8.000 Ft"],
  ["39.000.Ft", "39.000 Ft"],
  ["5000Ft", "5.000 Ft"],
  ["elérhetőek", "elérhetők"],
  ["használatod", "használhatod"],
  ["használhatjátok", "használhatod"],
  ["Authentikus", "Autentikus"],
  ["eszközeink lehetővé teszi", "eszközeink lehetővé teszik"],
  ["haj-stylistjai", "hajstylistjai"],
  ["kérjen ajánlatot", "kérj ajánlatot"],
  ["Esemény- és csapatépítés fotózás", "Esemény- és csapatépítő fotózás"],
  ["igényeire és méretéhez szabva", "igényeihez és méretéhez szabva"],
  ["egy galéria ami", "egy galéria, amely"],
  ["photoshoots packages", "photoshoot packages"],
  ["magazine quality", "magazine-quality"],
  ["modelling carreer", "modelling career"],
  ["pictures that shows", "pictures that show"],
  ["pictures about your pet", "pictures of your pet"],
  ["make up", "make-up"],
  ["high end", "high-end"]
];

const applyCopyFixes = (value) => {
  if (typeof value === "string") return copyFixes.reduce((text, [from, to]) => text.replaceAll(from, to), value);
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) value[index] = applyCopyFixes(value[index]);
    return value;
  }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) value[key] = applyCopyFixes(value[key]);
  }
  return value;
};

const germanCopyFixes = [
  ["Self-Service", "Selbstbedienungs"],
  ["Partyfotos", "Feierfotos"],
  ["editorielle", "editoriale"],
  ["kollaborativ", "im Austausch mit ihren Kund:innen"],
  ["bei Posing", "bei den Posen"],
  ["führen wir dich bei den Posen, Ausdruck und Details sicher durch die Session", "geben wir dir bei Posen, Ausdruck und Details sichere Anleitung"],
  ["in deinem Tempo", "in deinem eigenen Tempo"],
  ["Studio-Licht setzen", "Studio-Licht einrichten"],
  ["Licht führen", "Licht setzen"],
  ["Chemie und Ausrüstung", "Chemikalien und Ausrüstung"],
  ["on location", "vor Ort"],
  ["Make-up- und Hair-Team", "Make-up- und Haarstyling-Team"],
  ["Visuals", "Bildmaterial"],
  ["Aufmerksamkeitsstarke Bildmaterial", "Aufmerksamkeitsstarkes Bildmaterial"],
  ["Executive-, Leadership- und Gründerporträts", "Führungs-, Management- und Gründerporträts"],
  ["Website- und Über-uns-Bilder", "Bilder für Website und Über-uns-Seite"],
  ["Fitness- und Yogashootings", "Fitness- und Yoga-Fotoshootings"],
  ["sauberer, hochwertiger Bildsprache", "klarem, hochwertigem Look"],
  ["ein Model bis zur Gruppe", "ein Model oder eine Gruppe"],
  ["können gebucht werden", "stehen zur Buchung bereit"],
  ["Beauftrage unsere professionellen Fotograf:innen für dein Werbeprojekt", "Buche unsere professionellen Fotograf:innen für dein Werbeprojekt"]
];
const applyGermanCopyFixes = (value, inGerman = false) => {
  if (typeof value === "string") return inGerman ? germanCopyFixes.reduce((text, [from, to]) => text.replaceAll(from, to), value) : value;
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) value[index] = applyGermanCopyFixes(value[index], inGerman);
    return value;
  }
  if (!value || typeof value !== "object") return value;
  for (const [key, nestedValue] of Object.entries(value)) value[key] = applyGermanCopyFixes(nestedValue, inGerman || key === "de");
  return value;
};

const applyHungarianPriceFormat = (value) => {
  if (typeof value === "string") {
    return value.replace(/(\d{1,3}(?:\.\d{3})+|\d{4,})\.?\s*HUF/g, (_, amount) => `${amount.replaceAll(".", " ")} Ft`);
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) value[index] = applyHungarianPriceFormat(value[index]);
    return value;
  }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) value[key] = applyHungarianPriceFormat(value[key]);
  }
  return value;
};

const applyGermanPriceFormat = (value) => {
  if (typeof value === "string") {
    return value.replace(/(\d{1,3}(?:\.\d{3})+|\d{4,})\.\s*HUF/g, "$1 HUF");
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) value[index] = applyGermanPriceFormat(value[index]);
    return value;
  }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) value[key] = applyGermanPriceFormat(value[key]);
  }
  return value;
};

const applyHungarianPriceFormats = (value) => {
  if (Array.isArray(value)) {
    value.forEach(applyHungarianPriceFormats);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, nestedValue] of Object.entries(value)) {
    if (key === "hu") applyHungarianPriceFormat(nestedValue);
    else if (key === "de") applyGermanPriceFormat(nestedValue);
    else applyHungarianPriceFormats(nestedValue);
  }
};

[homeContent, studioContent, selfieContent, equipmentContent, propsContent, residentArtistContent, modelsContent, packagesContent, photoPackageSets, commonUpgrades, serviceContent, specialContent, modelDigitalsGuideContent, mentoringContent, seasonalContent, profileContent, postBookingContent, selfiePostBookingContent, weddingContent, legalContent].forEach(applyCopyFixes);
[homeContent, studioContent, selfieContent, equipmentContent, propsContent, residentArtistContent, modelsContent, packagesContent, photoPackageSets, commonUpgrades, serviceContent, specialContent, modelDigitalsGuideContent, mentoringContent, seasonalContent, profileContent, postBookingContent, selfiePostBookingContent, weddingContent, legalContent].forEach(applyGermanCopyFixes);
[homeContent, studioContent, selfieContent, equipmentContent, propsContent, residentArtistContent, modelsContent, packagesContent, photoPackageSets, commonUpgrades, serviceContent, specialContent, modelDigitalsGuideContent, mentoringContent, seasonalContent, profileContent, postBookingContent, selfiePostBookingContent, weddingContent, legalContent].forEach(applyHungarianPriceFormats);

export { weddingCategoryGalleries };

export const weddingContentCreation = {
  "de": {
    "title": "Wedding Content Creation",
    "description": "Erlebt die kleinen Momente noch einmal: mit spontanen Blicken hinter die Kulissen und kurzen Videos zum Teilen. Optional zu eurem Fotografie-Paket buchbar.",
    "priceLabel": "zu jedem Paket zubuchbar",
    "price": "59.000 HUF"
  },
  "hu": {
    "title": "Esküvői tartalomkészítés",
    "description": "Éljétek át újra az apró pillanatokat spontán, kulisszák mögötti felvételekkel és megosztásra szánt rövid videókkal. Opcionális kiegészítő a fotós csomagotokhoz.",
    "priceLabel": "bármely csomaghoz hozzáadható",
    "price": "59.000 HUF"
  },
  "en": {
    "title": "Wedding Content Creation",
    "description": "Relive the little moments through candid, behind-the-scenes clips and short videos made for sharing. An optional addition to your photography package.",
    "priceLabel": "add to any package for",
    "price": "59.000 HUF"
  }
};
