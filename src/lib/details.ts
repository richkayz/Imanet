// Long-form copy for the service and product detail pages, keyed by the item name in site-data.
export type DetailCopy = {
  headline: string;
  intro: string;
  story: string[];
  features: { title: string; text: string }[];
  idealFor: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  storyHeading?: string;
  featuresHeading?: string;
  processHeading?: string;
  ctaHeading?: string;
  ctaText?: string;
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
  "Printer Repair & Servicing": {
    headline: "Reliable printers. Clear prints. Less downtime.",
    intro: "Printer repairs, routine servicing and the right cartridges and inks — practical support to keep your office and print equipment ready for the next job.",
    storyHeading: "Keep everyday printing dependable.",
    featuresHeading: "Repairs, servicing and printer supplies.",
    processHeading: "From printer problem to a practical solution.",
    ctaHeading: "Let’s get your printer back to work.",
    ctaText: "Send your printer model, the fault or the cartridge code. We’ll discuss compatibility, availability and the work needed before you decide how to proceed.",
    story: [
      "When a printer stops feeding paper, produces faded pages or displays an error, the interruption affects more than one document. Invoices, reports, school materials and customer orders all depend on equipment that works when you need it. We help you describe the problem clearly and work towards a sensible repair or servicing plan.",
      "Our support brings together fault diagnosis, maintenance and consumables. Share whether you use an office inkjet, laser printer, multifunction copier or large-format machine. The repair options depend on the model, its condition and the parts available; we discuss these with you rather than promise a fix before the machine has been assessed.",
      "Cartridges and inks are just as important as the machine itself. A similar-looking cartridge or bottle is not necessarily compatible. We use your printer model and supply code to help identify an appropriate option, with price and availability confirmed before an order is agreed.",
    ],
    features: [
      { title: "Printer fault diagnosis", text: "Tell us about error messages, failed print jobs, unusual noises or feeding problems. Assessment helps establish whether the issue involves the machine, supplies, settings or connection." },
      { title: "Repairs & replacement parts", text: "Support for recurring paper jams, worn feed components and other mechanical faults. Any replacement parts and repair costs are discussed after assessment and depend on model compatibility and availability." },
      { title: "Routine servicing & maintenance", text: "Cleaning and inspection of accessible components, paper paths and consumable condition, followed by test prints where appropriate. Service intervals depend on your printer and how heavily it is used." },
      { title: "Print-quality troubleshooting", text: "Help with faded output, streaks, smudging, missing colours or uneven results. We review the supply condition, paper and printer settings before recommending the next step." },
      { title: "Toner cartridges", text: "Black and colour toner enquiries for laser printers and copiers. Send the machine model, cartridge code and required quantity; genuine or compatible options are discussed according to what is available." },
      { title: "Ink cartridges & ink bottles", text: "Ink supplies for cartridge and refillable-tank printers, plus enquiries for large-format inks. The ink type must match the specific machine; do not mix inks or refill with an unconfirmed product." },
      { title: "Drums & maintenance consumables", text: "Ask about imaging drums, maintenance boxes, waste-toner containers and other replaceable supplies. Not every printer uses the same system, so the exact model and part code matter." },
      { title: "Setup & printing support", text: "Help identifying driver, print-setting and connection issues that can resemble hardware faults. Tell us how the printer is connected and which devices are affected so we can advise on suitable support." },
    ],
    idealFor: ["Offices & service providers", "Schools & institutions", "Retail & hospitality teams", "Print shops & production studios", "Small businesses & home offices"],
    process: [
      "Describe the issue — send the printer brand and model, error message, symptoms and a sample of the faulty print if available.",
      "Assess the options — we discuss diagnosis, compatibility and any inspection needed. Repair scope, parts, price and timing are confirmed once the requirements are clear.",
      "Agree the work or supplies — choose the repair, servicing or consumables option that suits your machine. No assumed parts compatibility or unconfirmed stock promises.",
      "Check the result — after the agreed work, review print output and receive practical guidance on paper handling, supplies and ongoing care.",
    ],
    faqs: [
      { q: "Which printers can you help with?", a: "Send the exact brand and model of your office inkjet, laser printer, copier or large-format machine. We confirm suitable support, parts and consumable availability for that model before you proceed." },
      { q: "How do I order the right cartridge or ink?", a: "Share your printer model and the code on the existing cartridge or bottle. Include the colour and quantity you need. We confirm the proposed supply and compatibility before an order is agreed." },
      { q: "Do you offer genuine and compatible cartridges?", a: "Ask about the available options for your machine. The product type, suitability, price and availability are confirmed for your enquiry; not every option is available for every printer." },
      { q: "Can servicing prevent printer problems?", a: "Routine care can help identify worn parts, paper-path contamination and supply issues early, but cannot guarantee a printer will never fail. The recommended interval depends on the model, environment and printing volume." },
      { q: "How much does a repair cost and how long does it take?", a: "Cost and timing depend on the fault, inspection findings and parts availability. Share the model and symptoms for initial guidance; a repair price and schedule are discussed once the work is understood." },
      { q: "What should I do before asking for help?", a: "Note the error message and printer model. Follow the manufacturer’s safe shutdown instructions, avoid forcing jammed parts and do not open electrical assemblies. Tell us what happened and which troubleshooting steps you have already tried." },
    ],
  },
  "Digital & Large Format Printing": {
    headline: "Big prints that stop people in their tracks.",
    intro: "Roll-up banners, billboards, wall graphics, backdrops and window displays printed large, sharp and colour-true — built to be seen from across the room or across the street.",
    story: [
      "When your brand needs to be noticed from a distance, size matters. A well-printed roll-up at an exhibition, a branded backdrop at a launch or a wall graphic in your reception turns an ordinary space into one that clearly belongs to you.",
      "We print on banner vinyl, mesh, fabric, self-adhesive vinyl and rigid boards, with finishing and installation handled for you. Colours stay rich and text stays crisp at every size, so your brand looks just as strong up close as it does from afar.",
    ],
    features: [
      { title: "Roll-ups & pull-up banners", text: "Portable displays for exhibitions, events, launches and receptions." },
      { title: "Billboards & backdrops", text: "Large-scale prints for stages, press walls and outdoor visibility." },
      { title: "Wall & window graphics", text: "Self-adhesive prints that brand offices, shops and glass frontages." },
      { title: "Finishing & installation", text: "Eyelets, hemming, frames and on-site fitting so it goes up right." },
    ],
    idealFor: ["Corporate companies", "Events & exhibitions", "Retail shops", "Churches & weddings", "Schools & institutions"],
    process: standardProcess,
    faqs: [
      { q: "What sizes can you print?", a: "From A0 posters to multi-panel billboards. Share your space measurements and we’ll advise the best format." },
      { q: "Is it suitable for outdoor use?", a: "Yes. We recommend weather-resistant materials and inks for prints that will live outside." },
      { q: "Can you install it for us?", a: "Ask us about installation for your project and we’ll plan it with you." },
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
  "Banners & Signages": {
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
  "Fleet Branding": {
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
  "Corporate Gifts & Promotional Merchandise": {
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
  "Corporate Branding & 3D Signages": {
    headline: "One identity, built to be seen in every space.",
    intro: "Indoor and outdoor corporate branding, dimensional 3D letters, illuminated logos and reception signs that make your premises unmistakably yours.",
    story: [
      "Your offices, reception and shopfront tell visitors who you are before anyone says a word. Consistent branding across walls, glass, doors and signs builds confidence the moment people walk in.",
      "We design and produce 3D lettering, acrylic and metal logos, neon and lightbox signs, wall graphics and full office branding, then install them cleanly so every surface carries the same strong identity.",
    ],
    features: [
      { title: "3D letters & logos", text: "Acrylic, metal and built-up dimensional signage, lit or unlit." },
      { title: "Reception & office branding", text: "Logo walls, glass frosting and wall graphics for interiors." },
      { title: "Shopfront & outdoor branding", text: "Building signs and frontages that stand out from the street." },
      { title: "Brand identity design", text: "Logos, colours and stationery brought together as one system." },
    ],
    idealFor: ["Corporate offices", "Banks & finance", "Clinics & pharmacies", "Hotels", "Retail shops"],
    process: [...standardProcess.slice(0, 3), "Installation — our team mounts and finishes your signage on site."],
    faqs: [
      { q: "Can 3D signs be illuminated?", a: "Yes — we offer front-lit, back-lit (halo) and neon-style options." },
      { q: "Do you brand whole offices?", a: "Yes. We can plan and deliver reception, wall, glass and door branding as one project." },
    ],
  },
  "Packaging Solutions": {
    headline: "Packaging that carries your brand home.",
    intro: "Food packaging, custom boxes, paper bags, non-woven bags, shopping and gift bags and Kwanjula packaging — printed with your brand and built for real use.",
    story: [
      "Packaging is the part of your brand customers actually hold. A well-made box, bag or takeaway pack protects the product, tells your story and keeps advertising long after the sale.",
      "We produce everything from pizza and burger boxes to corrugated cartons, kraft and laminated paper bags, reusable non-woven bags and elegant gift packaging for weddings and Kwanjula ceremonies.",
    ],
    features: [
      { title: "Food packaging", text: "Pizza boxes, burger boxes, takeaway packs, cups and food-safe wraps." },
      { title: "Custom boxes", text: "Printed product boxes and corrugated cartons in any size." },
      { title: "Paper & non-woven bags", text: "Kraft, laminated and reusable fabric bags with your logo." },
      { title: "Gift & Kwanjula packaging", text: "Premium bags and boxes for ceremonies, gifts and events." },
    ],
    idealFor: ["Restaurants & cafés", "Manufacturers", "Retail & boutiques", "Pharmacies", "Event planners"],
    process: standardProcess,
    faqs: [
      { q: "Is your food packaging food-safe?", a: "Yes. We use food-grade boards and coatings for packaging that touches food." },
      { q: "Can you make a box to my product’s size?", a: "Yes — share your product dimensions and we’ll design a box to fit." },
    ],
  },
  "Safetywear": {
    headline: "Protect your team. Show your brand.",
    intro: "Reflective vests, high-visibility jackets, coveralls, helmets and safety gear branded with your logo for sites, fleets and factories.",
    story: [
      "On construction sites, roads and factory floors, safety gear is worn every day. Branding it means your team stays protected and your company stays visible wherever the work happens.",
      "We supply and brand reflective vests, hi-vis jackets, coveralls, helmets and boots, matching your colours and printing or embroidering your logo so it lasts through hard work and washing.",
    ],
    features: [
      { title: "Reflective vests", text: "High-visibility vests printed with your logo and team names." },
      { title: "Coveralls & jackets", text: "Durable workwear for engineering, fuel and field teams." },
      { title: "Helmets & accessories", text: "Branded hard hats, caps and accessories." },
      { title: "Bulk team orders", text: "Full size runs prepared and packed per team or site." },
    ],
    idealFor: ["Construction", "Engineering", "Fuel stations", "Logistics & fleets", "Manufacturing"],
    process: standardProcess,
    faqs: [
      { q: "Will the logo survive washing?", a: "Yes. We use print and embroidery methods suited to heavy-duty garments." },
      { q: "Can you add names or numbers?", a: "Yes — individual names, numbers or roles can be added to each item." },
    ],
  },
};

const merchandiseFaq = { q: "Can you add our logo and colours?", a: "Yes. Every item is branded with your artwork, and we send a proof before production."  };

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
