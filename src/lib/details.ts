// Long-form copy for the service and product detail pages, keyed by the item name in site-data.
export type DetailCopy = {
  headline: string;
  intro: string;
  story: string[];
  features: { title: string; text: string }[];
  idealFor: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const standardProcess = [
  "Brief — tell us what you need, quantities and your deadline on WhatsApp, by phone or through our quote form.",
  "Design & proof — our designers prepare or refine your artwork and send a digital proof for your approval.",
  "Production — we print, cut and finish in-house, checking colour and quality at every stage.",
  "Delivery — your order is packed with care and ready for collection or delivery to your business.",
];

export const serviceDetails: Record<string, DetailCopy> = {
  "Commercial Printing": {
    headline: "Print that carries the weight of your business.",
    intro: "Company profiles, brochures, letterheads and annual reports produced with sharp detail, rich colour and finishes that feel as professional as you are.",
    story: [
      "Your printed materials are often the first thing a client holds from your business. A thin, faded brochure says one thing; a crisp, well-bound company profile on quality stock says something entirely different. We help you make sure it says the right thing.",
      "From the choice of paper weight to lamination, spot finishes and binding, every detail is considered. We handle large runs with consistent colour from the first copy to the last, so your brand looks the same in every hand it reaches.",
    ],
    features: [
      { title: "Brochures & company profiles", text: "Folded, stapled or perfect-bound documents that present your story with confidence." },
      { title: "Corporate stationery", text: "Letterheads, envelopes, invoice books and folders matched to your brand identity." },
      { title: "Premium finishes", text: "Matte or gloss lamination, soft-touch, spot UV and foil to elevate key pieces." },
      { title: "Consistent colour", text: "Careful colour management keeps your brand colours true across every run." },
    ],
    idealFor: ["Corporate companies", "NGOs & institutions", "Schools", "Banks & finance", "Event organisers"],
    process: standardProcess,
    faqs: [
      { q: "Can you help with the design?", a: "Yes. Our design team can create your layout from scratch or prepare your existing artwork for print." },
      { q: "What is the minimum order?", a: "It depends on the item. Share your quantity with us and we’ll recommend the most cost-effective method." },
    ],
  },
  "Digital Printing": {
    headline: "Fast, vivid printing for when you need it now.",
    intro: "Short runs, personalised pieces and everyday essentials printed in full colour with precision — without the waiting time of large-volume production.",
    story: [
      "Not every job needs thousands of copies. Event programmes, flyers for a weekend promotion, certificates, tickets and personalised invitations all benefit from digital printing’s speed and flexibility.",
      "Digital printing also lets you test a design, print variable names or numbers, and update content often — ideal for businesses that move quickly and want their materials to keep up.",
    ],
    features: [
      { title: "Short-run friendly", text: "Print exactly what you need, from a handful of copies upwards." },
      { title: "Quick turnaround", text: "Ideal for urgent jobs, last-minute events and time-sensitive promotions." },
      { title: "Personalisation", text: "Variable names, numbers and details for certificates, tickets and invitations." },
      { title: "Vibrant full colour", text: "Bright, precise colour reproduction on a wide range of papers and cards." },
    ],
    idealFor: ["Event organisers", "Restaurants & cafés", "Retail shops", "Schools", "Start-ups"],
    process: standardProcess,
    faqs: [
      { q: "How quickly can you print?", a: "Many digital jobs can be turned around quickly once artwork is approved. Tell us your deadline and we’ll confirm." },
      { q: "Can each copy be different?", a: "Yes — variable data printing lets every piece carry a different name, number or detail." },
    ],
  },
  "Corporate Branding": {
    headline: "One identity. Every touchpoint. Unmistakably you.",
    intro: "We bring your brand to life consistently — from logos and stationery to merchandise, signage, uniforms and vehicles — so customers recognise you wherever they meet you.",
    story: [
      "Strong brands are built on consistency. When your business card, shopfront, delivery truck and staff uniform all speak the same visual language, customers trust you faster and remember you longer.",
      "IMANET Concepts acts as one partner for your entire brand rollout. Instead of coordinating multiple suppliers and fighting mismatched colours, you get one team that understands your identity and applies it with care on every surface.",
    ],
    features: [
      { title: "Brand rollouts", text: "Apply your identity across print, signage, merchandise, uniforms and vehicles." },
      { title: "Logo & identity support", text: "Refine or create logos, colour palettes and brand guidelines." },
      { title: "Corporate gifts", text: "Branded pens, tumblers, mugs and gift sets for staff and clients." },
      { title: "Launch & event kits", text: "Everything you need for a product launch, AGM or company anniversary." },
    ],
    idealFor: ["Corporate companies", "New businesses", "Banks & finance", "NGOs", "Hospitality groups"],
    process: standardProcess,
    faqs: [
      { q: "Can you brand everything at once?", a: "Yes. We coordinate full rollouts so all items arrive consistent and on schedule." },
      { q: "We don’t have a logo yet — can you help?", a: "Absolutely. We can develop your identity first, then apply it across your materials." },
    ],
  },
  Packaging: {
    headline: "Packaging that sells before it’s even opened.",
    intro: "Custom boxes, takeaway packaging and product cartons designed to protect what’s inside and make the unboxing part of your brand story.",
    story: [
      "On a busy shelf or at a delivery handover, packaging is your silent salesperson. Customers judge quality by what they hold first, and well-designed packaging turns a simple purchase into a moment worth sharing.",
      "We produce packaging for restaurants, bakeries, retailers and product brands — like the coordinated pizza boxes, takeaway boxes and kraft bags we created for Bajuka Restaurant — sized and printed to suit your products exactly.",
    ],
    features: [
      { title: "Custom dimensions", text: "Boxes and cartons made to fit your products, not the other way round." },
      { title: "Food & takeaway packaging", text: "Pizza boxes, burger boxes, cups and bags for restaurants and cafés." },
      { title: "Retail & product boxes", text: "Presentation boxes that make products look premium on the shelf." },
      { title: "Coordinated sets", text: "Matching boxes, bags, cups and stickers for a complete brand experience." },
    ],
    idealFor: ["Restaurants & cafés", "Bakeries", "Retail brands", "Cosmetics & beauty", "Manufacturers"],
    process: standardProcess,
    faqs: [
      { q: "Can you make packaging for food?", a: "Yes — we produce takeaway boxes, bags and cups suitable for restaurants and cafés." },
      { q: "Can I order a sample first?", a: "Ask us about sampling for your project so you can check size and finish before the full run." },
    ],
  },
  "Paper Bags": {
    headline: "A bag your customers are proud to carry.",
    intro: "Strong, beautifully printed paper bags in custom sizes, colours and handles — a walking advertisement for your brand long after the sale.",
    story: [
      "Every branded bag that leaves your shop travels through streets, offices and homes, introducing your business to people who have never visited you. It’s one of the most effective forms of advertising you can own.",
      "We print kraft, white and coloured paper bags with rope, twisted or flat handles, in matte or gloss finishes. Whether you’re a boutique, salon, supermarket or restaurant, we make bags that match your style and survive the journey home.",
    ],
    features: [
      { title: "Custom sizes", text: "From small jewellery bags to large shopping bags." },
      { title: "Handle options", text: "Rope, twisted paper or flat handles to suit your brand." },
      { title: "Finishes", text: "Kraft, matte, gloss and full-colour printing." },
      { title: "Durable build", text: "Reinforced bases and handles for heavier items." },
    ],
    idealFor: ["Boutiques & fashion", "Salons & spas", "Supermarkets", "Restaurants", "Gift shops"],
    process: standardProcess,
    faqs: [
      { q: "Are paper bags eco-friendly?", a: "Paper bags are a reusable, recyclable alternative to plastic — a choice customers increasingly value." },
      { q: "Can you print on both sides?", a: "Yes. We can print one side, both sides or full-wrap designs." },
    ],
  },
  "Restaurant Menus": {
    headline: "Menus that make guests hungry before they order.",
    intro: "Elegant, durable menus — bound books, folded cards and table menus — designed to showcase your food and reflect the atmosphere of your restaurant.",
    story: [
      "Your menu is the one piece of branding every guest reads from start to finish. A well-designed menu guides choices, highlights signature dishes and sets expectations for the entire dining experience.",
      "We produce menus that look beautiful and survive busy service — from luxurious black-and-gold bound menu books to wipe-clean laminated cards and table-top displays.",
    ],
    features: [
      { title: "Bound menu books", text: "Premium covers with gold or silver detailing for fine dining." },
      { title: "Laminated & wipe-clean", text: "Durable menus built for daily handling and spills." },
      { title: "Food photography layouts", text: "Designs that make your dishes the hero." },
      { title: "Matching extras", text: "Table tents, drinks lists, takeaway menus and flyers." },
    ],
    idealFor: ["Restaurants", "Hotels", "Cafés & lounges", "Bars", "Catering companies"],
    process: standardProcess,
    faqs: [
      { q: "Can you update menus when prices change?", a: "Yes. We keep your design ready so reprints with new prices or dishes are quick." },
      { q: "Do you design the menu layout?", a: "Yes — our designers structure your menu to highlight your best-selling dishes." },
    ],
  },
  "Labels & Stickers": {
    headline: "Small labels. Big impressions.",
    intro: "Product labels, packaging stickers and promotional decals in custom shapes and durable materials, printed in colour that stands out.",
    story: [
      "A label is where your product introduces itself. It carries your brand, tells your story and gives customers the information they need — all in a few square centimetres.",
      "We print labels for bottles, jars, cosmetics, food and packaging, as well as branded seal stickers and promotional decals, on paper, vinyl and waterproof materials.",
    ],
    features: [
      { title: "Custom shapes", text: "Round, square, oval or die-cut to your exact design." },
      { title: "Durable materials", text: "Waterproof and oil-resistant options for demanding products." },
      { title: "Roll or sheet", text: "Supplied in the format that suits your packing process." },
      { title: "Seal & brand stickers", text: "Finish your bags and boxes with a branded touch." },
    ],
    idealFor: ["Food & beverage brands", "Cosmetics", "Bakeries", "Manufacturers", "Online sellers"],
    process: standardProcess,
    faqs: [
      { q: "Can labels survive the fridge?", a: "Yes — choose waterproof vinyl or laminated labels for chilled and wet conditions." },
      { q: "Can you print barcodes?", a: "Yes, include your barcode in the artwork and we’ll make sure it prints clearly." },
    ],
  },
  "Signage & Banners": {
    headline: "Be seen from across the street.",
    intro: "Shopfront signs, dimensional lettering, roll-up banners, flags and in-store graphics that turn attention into foot traffic.",
    story: [
      "Great signage works around the clock. It tells people where you are, what you offer and why they should step inside — long before a conversation begins.",
      "From illuminated dimensional letters and full shopfront makeovers to roll-up banners and feather flags for events, we design, produce and install signage built to stay bright and impressive.",
    ],
    features: [
      { title: "Shopfront & building signs", text: "Dimensional, illuminated and flat signage for your premises." },
      { title: "Roll-up & pull-up banners", text: "Portable displays for events, exhibitions and reception areas." },
      { title: "Flags & outdoor displays", text: "Feather flags, teardrop flags and large-format banners." },
      { title: "Interior & window graphics", text: "Wall branding, window vinyl and point-of-sale displays." },
    ],
    idealFor: ["Retail shops", "Banks & offices", "Event organisers", "Restaurants", "Fuel stations"],
    process: [...standardProcess.slice(0, 3), "Installation — our team installs signage on site safely and neatly."],
    faqs: [
      { q: "Do you install signs?", a: "Yes. We handle installation so your sign is fitted safely and looks right." },
      { q: "Will outdoor signs fade?", a: "We use weather-resistant materials and inks designed for outdoor conditions." },
    ],
  },
  "Vehicle Branding": {
    headline: "Turn every journey into an advertisement.",
    intro: "High-impact truck, van and car graphics — from partial wraps to full-body branding — that make your fleet impossible to miss on the road.",
    story: [
      "A branded vehicle is seen by thousands of people every day. It works in traffic, at delivery points and parked outside your customers’ premises, turning everyday operations into constant visibility.",
      "We’ve branded fleets for brands such as Global Paints and Elgon Bottling Company. Our team designs graphics to fit each vehicle’s shape, prints on durable vehicle-grade vinyl and applies it carefully for a clean, long-lasting finish.",
    ],
    features: [
      { title: "Full & partial wraps", text: "Complete coverage or targeted graphics to suit your budget." },
      { title: "Fleet consistency", text: "Identical branding across every vehicle in your fleet." },
      { title: "Durable vinyl", text: "Vehicle-grade materials designed to handle sun and weather." },
      { title: "Professional application", text: "Careful fitting around curves, doors and panels." },
    ],
    idealFor: ["Distributors", "Manufacturers", "Delivery companies", "Beverage brands", "Service companies"],
    process: [...standardProcess.slice(0, 3), "Application — our team applies the graphics to your vehicles for a clean finish."],
    faqs: [
      { q: "Can you brand a whole fleet?", a: "Yes. We plan fleet projects so vehicles are branded consistently with minimal downtime." },
      { q: "Will it damage the paint?", a: "Quality vehicle vinyl, correctly applied and removed, protects rather than harms the paintwork." },
    ],
  },
  "Promotional Merchandise": {
    headline: "Gifts people keep. Brands people remember.",
    intro: "Branded mugs, bottles, pens, tumblers, caps and gift sets that keep your name in your customers’ hands every single day.",
    story: [
      "A useful branded item can stay on a desk, in a bag or on a kitchen shelf for years. Each time it’s used, your brand gets another moment of attention — at a fraction of the cost of traditional advertising.",
      "We help you choose items that fit your audience and budget, then brand them beautifully — from personalised bamboo bottles and ceramic mugs to executive gift sets for clients and staff.",
    ],
    features: [
      { title: "Drinkware", text: "Ceramic mugs, tumblers and bamboo or steel bottles." },
      { title: "Writing & desk items", text: "Branded pens, notebooks and desk accessories." },
      { title: "Gift sets", text: "Curated, gift-ready packs for clients, staff and events." },
      { title: "Event giveaways", text: "Affordable branded items for launches, expos and conferences." },
    ],
    idealFor: ["Corporate companies", "Tourism & hospitality", "Event organisers", "NGOs", "Schools"],
    process: standardProcess,
    faqs: [
      { q: "Can you personalise each item with a name?", a: "Yes — we can add individual names for staff gifts and VIP guests." },
      { q: "Can you suggest items within my budget?", a: "Of course. Share your budget and audience and we’ll recommend the best options." },
    ],
  },
  "Corporate Uniforms & Workwear": {
    headline: "A team people recognise on the job.",
    intro: "Branded uniforms, hospitality wear, coveralls, reflective safety wear and waistcoats that make your team look professional, coordinated and trustworthy.",
    story: [
      "Uniforms do more than dress your team. They build trust with customers, create a sense of belonging among staff and make your business instantly recognisable on site, on the shop floor or behind the counter.",
      "We supply and brand uniforms for restaurants, hotels, factories, construction teams and corporate offices — combining comfortable, durable garments with neat embroidery or printing of your logo.",
    ],
    features: [
      { title: "Hospitality uniforms", text: "Chef jackets, aprons and service wear for restaurants and hotels." },
      { title: "Corporate wear", text: "Shirts, waistcoats and polos for customer-facing staff." },
      { title: "Workwear & coveralls", text: "Durable garments for factories, workshops and field teams." },
      { title: "Branded safety wear", text: "Reflective vests and high-visibility clothing with your logo." },
    ],
    idealFor: ["Restaurants & hotels", "Factories", "Construction", "Retail stores", "Corporate offices"],
    process: standardProcess,
    faqs: [
      { q: "Do you embroider or print logos?", a: "Both. We recommend the best method depending on the garment and how it will be used." },
      { q: "Can you supply different sizes?", a: "Yes — provide your team’s size breakdown and we’ll prepare the full order." },
    ],
  },
};

const merchandiseFaq = { q: "Can you add our logo and colours?", a: "Yes. Every item is branded with your artwork, and we send a proof before production." };

export const productDetails: Record<string, DetailCopy> = {
  "Branded paper bags": {
    headline: "Your brand, carried proudly through the city.",
    intro: "Custom-printed paper bags that make every purchase feel special and turn your customers into walking ambassadors.",
    story: [
      "A quality paper bag tells customers you care about the details. It protects their purchase, elevates the shopping experience and keeps advertising your business long after they leave.",
      "Choose your size, paper type, handle style and finish. We print your logo and artwork with crisp, vibrant colour on kraft, white or coloured stock.",
    ],
    features: [
      { title: "Sizes for every product", text: "Small, medium, large and custom dimensions." },
      { title: "Choice of handles", text: "Rope, twisted paper or flat handles." },
      { title: "Premium finishes", text: "Matte, gloss or natural kraft." },
      { title: "Strong construction", text: "Reinforced base and handle patches." },
    ],
    idealFor: ["Boutiques", "Salons", "Supermarkets", "Restaurants", "Gift shops"],
    process: standardProcess,
    faqs: [{ q: "Can I get different sizes in one order?", a: "Yes — mix sizes with the same design for a coordinated range." }, merchandiseFaq],
  },
  "Business cards & stationery": {
    headline: "Make every introduction count.",
    intro: "Business cards, letterheads, envelopes and folders printed on premium stock with finishes that feel as professional as your service.",
    story: [
      "A business card is a handshake you leave behind. Thick stock, sharp printing and a considered finish make sure yours is kept, not discarded.",
      "Pair your cards with matching letterheads, envelopes, invoice books and presentation folders for a complete, consistent stationery set.",
    ],
    features: [
      { title: "Premium card stock", text: "Thick, quality papers with a satisfying feel." },
      { title: "Special finishes", text: "Matte, gloss, soft-touch, spot UV or foil." },
      { title: "Matching stationery", text: "Letterheads, envelopes, folders and invoice books." },
      { title: "Design included", text: "Our team can design or refine your layout." },
    ],
    idealFor: ["Professionals", "Corporate teams", "Start-ups", "Consultants", "Real estate agents"],
    process: standardProcess,
    faqs: [{ q: "Can I order cards for my whole team?", a: "Yes — send the names and titles and we’ll prepare cards for everyone." }, merchandiseFaq],
  },
  "Restaurant menus": {
    headline: "A beautiful first impression before the first bite.",
    intro: "Bound menu books, folded menus and table cards that showcase your dishes and match your restaurant’s atmosphere.",
    story: [
      "Guests spend more time with your menu than almost anything else in your restaurant. A clear, attractive menu helps them choose with confidence and encourages them to try your signature dishes.",
      "We produce premium menu books with elegant covers, durable laminated menus for busy service, and matching takeaway menus and table tents.",
    ],
    features: [
      { title: "Luxury menu covers", text: "Black, gold and custom covers for fine dining." },
      { title: "Durable inner pages", text: "Laminated pages that wipe clean easily." },
      { title: "Food-first layouts", text: "Designs that make your dishes look irresistible." },
      { title: "Easy updates", text: "Reprint pages quickly when prices change." },
    ],
    idealFor: ["Restaurants", "Hotels", "Cafés", "Lounges & bars", "Caterers"],
    process: standardProcess,
    faqs: [{ q: "Can you photograph our food?", a: "Ask us about your project — we can work with your photos or advise on the best approach." }, merchandiseFaq],
  },
  "Corporate gift sets": {
    headline: "Everyday objects. Extraordinary brand recall.",
    intro: "Curated, gift-ready sets of branded bottles, notebooks, pens and more — perfect for clients, staff and special occasions.",
    story: [
      "A thoughtful gift strengthens relationships in a way no advertisement can. Corporate gift sets show appreciation while keeping your brand present in your clients’ daily lives.",
      "We combine quality items — like personalised bamboo bottles, notebooks and pens — into beautifully presented sets branded with your logo and message.",
    ],
    features: [
      { title: "Curated combinations", text: "Choose items that suit your audience and budget." },
      { title: "Personalisation", text: "Add individual names for VIPs and staff." },
      { title: "Gift-ready presentation", text: "Branded boxes and packaging included." },
      { title: "Seasonal campaigns", text: "Ideal for end-of-year, anniversaries and launches." },
    ],
    idealFor: ["Corporate companies", "Banks", "Tourism brands", "NGOs", "Event organisers"],
    process: standardProcess,
    faqs: [{ q: "Can you deliver gift sets ready to hand out?", a: "Yes — sets arrive assembled and packed, ready for your team to distribute." }, merchandiseFaq],
  },
  "Custom packaging boxes": {
    headline: "Protect your product. Elevate your presentation.",
    intro: "Custom-sized boxes for food, retail and products, printed with your brand for a premium unboxing experience.",
    story: [
      "The right box keeps products safe and makes them look worth every shilling. Custom packaging gives you full control over size, structure and design.",
      "From pizza and takeaway boxes to product cartons and presentation boxes, we print and finish packaging that stands out on the shelf and on social media.",
    ],
    features: [
      { title: "Bespoke dimensions", text: "Sized precisely for your product." },
      { title: "Quality board", text: "Sturdy materials that protect contents." },
      { title: "Full-colour print", text: "Inside and outside printing available." },
      { title: "Matching range", text: "Coordinate with bags, stickers and cups." },
    ],
    idealFor: ["Restaurants", "Bakeries", "Retail brands", "Cosmetics", "Manufacturers"],
    process: standardProcess,
    faqs: [{ q: "Can you design the box structure?", a: "Yes — tell us what goes inside and we’ll recommend the right style and size." }, merchandiseFaq],
  },
  "Branded ceramic mugs": {
    headline: "Your brand on every desk and coffee table.",
    intro: "Custom-printed ceramic mugs that put your logo in front of your audience every morning.",
    story: [
      "Mugs are one of the most-used promotional items there is. They sit on desks, travel to meetings and become part of daily routines — giving your brand repeated, positive exposure.",
      "We print vibrant, long-lasting designs on quality ceramic mugs, ideal for staff welcome packs, client gifts, conferences and retail merchandise.",
    ],
    features: [
      { title: "Full-colour designs", text: "Logos, slogans and artwork printed clearly." },
      { title: "Quality ceramic", text: "Solid, everyday-use mugs." },
      { title: "Personalised names", text: "Make each mug unique for your team." },
      { title: "Gift boxes", text: "Optional branded boxes for presentation." },
    ],
    idealFor: ["Corporate offices", "Cafés", "Events", "Schools", "Tourism shops"],
    process: standardProcess,
    faqs: [{ q: "Can I order a small quantity?", a: "Share your quantity and we’ll advise on the best option for your order." }, merchandiseFaq],
  },
  "Hospitality uniforms": {
    headline: "Service that looks as good as it tastes.",
    intro: "Coordinated chef jackets, aprons and service wear for restaurants, cafés and hotels, branded with your identity.",
    story: [
      "In hospitality, your team is part of the experience. Smart, coordinated uniforms reassure guests, reflect your standards and make staff easy to identify.",
      "We supply comfortable, durable garments built for long shifts and frequent washing, finished with neat logo branding.",
    ],
    features: [
      { title: "Chef & kitchen wear", text: "Jackets, aprons and caps for kitchen teams." },
      { title: "Front-of-house wear", text: "Shirts, waistcoats and aprons for service staff." },
      { title: "Durable fabrics", text: "Made for long shifts and regular washing." },
      { title: "Logo branding", text: "Embroidered or printed with your identity." },
    ],
    idealFor: ["Restaurants", "Hotels", "Cafés", "Caterers", "Lounges"],
    process: standardProcess,
    faqs: [{ q: "Can you match our brand colours?", a: "Yes — we’ll source garments and branding to suit your colour palette." }, merchandiseFaq],
  },
  "Corporate waistcoats": {
    headline: "Polished, professional and unmistakably on-brand.",
    intro: "Smart, coordinated waistcoats for customer-facing staff, ushers and event teams.",
    story: [
      "Waistcoats offer a refined, professional look that works in banks, hotels, events and retail. They’re comfortable to wear over shirts and instantly identify your team.",
      "We supply waistcoats in a range of colours and fabrics, branded neatly with your logo for a coordinated, premium appearance.",
    ],
    features: [
      { title: "Tailored fit", text: "Clean, professional styles in multiple sizes." },
      { title: "Colour choice", text: "Options to suit your brand palette." },
      { title: "Neat branding", text: "Embroidered logos for a premium finish." },
      { title: "Team coordination", text: "Matching looks for entire departments." },
    ],
    idealFor: ["Banks", "Hotels", "Event teams", "Retail staff", "Ushers"],
    process: standardProcess,
    faqs: [{ q: "Do you make waistcoats for events?", a: "Yes — perfect for ushers, hosts and event staff." }, merchandiseFaq],
  },
  "Company workwear": {
    headline: "Built for the job. Branded for recognition.",
    intro: "Durable coveralls, branded work shirts and reflective safety wear for teams in the field, factory and workshop.",
    story: [
      "Workwear must be tough, comfortable and safe — and it should still represent your company well. Branded workwear builds professionalism and helps customers identify your team on site.",
      "We supply coveralls, work shirts and high-visibility safety wear, branded with your logo so your team looks capable and coordinated wherever they work.",
    ],
    features: [
      { title: "Coveralls", text: "Tough one-piece garments for demanding work." },
      { title: "Work shirts", text: "Comfortable branded shirts for daily use." },
      { title: "Safety wear", text: "Reflective vests and high-visibility clothing." },
      { title: "Lasting branding", text: "Logos applied to withstand regular washing." },
    ],
    idealFor: ["Factories", "Construction", "Fuel stations", "Technicians", "Delivery teams"],
    process: standardProcess,
    faqs: [{ q: "Can you add reflective strips?", a: "Yes — ask about reflective options for safety-focused teams." }, merchandiseFaq],
  },
  "Kwanjula gift packaging": {
    headline: "Celebrate tradition with unforgettable presentation.",
    intro: "Personalised gift bags, baskets and packaging for Kwanjula, Kukyala, weddings and family celebrations.",
    story: [
      "Introduction ceremonies are among life’s most meaningful moments. Beautifully personalised packaging honours the occasion and adds elegance to every gift presented.",
      "We design and print gift bags and packaging featuring the couple’s names, date and theme colours, coordinated across all gifts for a stunning display.",
    ],
    features: [
      { title: "Personalised names & dates", text: "Every bag carries your special details." },
      { title: "Theme colours", text: "Matched to your ceremony décor." },
      { title: "Coordinated sets", text: "Bags, boxes and labels in one design." },
      { title: "Premium finishes", text: "Elegant materials for a memorable display." },
    ],
    idealFor: ["Kwanjula & Kukyala", "Weddings", "Anniversaries", "Birthdays", "Graduations"],
    process: standardProcess,
    faqs: [{ q: "How early should we order?", a: "Contact us as early as possible with your ceremony date so we can plan design and production." }, { q: "Can you match our colour theme?", a: "Yes — share your theme and we’ll design to match." }],
  },
  "Branded pens & tumblers": {
    headline: "Useful every day. Remembered every time.",
    intro: "Branded pens, markers and travel tumblers finished with your business name — ideal giveaways and staff gifts.",
    story: [
      "Pens and tumblers are used daily, carried everywhere and seen by many. That makes them one of the most cost-effective ways to keep your brand visible.",
      "We brand quality pens and insulated tumblers with your logo, ideal for conferences, launches, client gifts and staff welcome packs.",
    ],
    features: [
      { title: "Branded pens", text: "Reliable writing instruments with your logo." },
      { title: "Travel tumblers", text: "Insulated drinkware that goes everywhere." },
      { title: "Bulk friendly", text: "Great value for events and giveaways." },
      { title: "Gift options", text: "Combine into sets with packaging." },
    ],
    idealFor: ["Conferences", "Corporate teams", "Schools", "NGOs", "Product launches"],
    process: standardProcess,
    faqs: [{ q: "Can pens and tumblers come as a set?", a: "Yes — we can package them together as a branded gift set." }, merchandiseFaq],
  },
};
