import { siteUrl } from "./seo";
import {
  Printer,
  ScanLine,
  Palette,
  Package,
  BookOpen,
  Tags,
  Flag,
  Truck,
  Gift,
  Shirt,
  HardHat,
} from "lucide-react";
import bamboo from "@/assets/portfolio/bamboo-bottles.asset.json";
import printerRepair from "@/assets/portfolio/printer-repair-technician.png.asset.json";
import restaurantMenus from "@/assets/portfolio/restaurant-menus.asset.json";
import tumbler from "@/assets/portfolio/branded-tumbler.asset.json";
import vehicle from "@/assets/portfolio/vehicle-branding.asset.json";
import printedMenu from "@/assets/portfolio/printed-menu.asset.json";
import wedding from "@/assets/portfolio/wedding-display.asset.json";
import garage from "@/assets/portfolio/garage-display.asset.json";
import flag from "@/assets/portfolio/feather-flag.asset.json";
import brochure from "@/assets/portfolio/product-brochure.asset.json";
import signage from "@/assets/portfolio/finance-signage.asset.json";
import retailBag from "@/assets/portfolio/retail-paper-bag.asset.json";
import heroCollage from "@/assets/portfolio/hero-collage.png.asset.json";
import corporateMerchandise from "@/assets/portfolio/corporate-merchandise.asset.json";
import hospitalityUniforms from "@/assets/portfolio/hospitality-uniforms.asset.json";
import corporateWaistcoats from "@/assets/portfolio/corporate-waistcoats.asset.json";
import paperBags from "@/assets/portfolio/paper-bag-collection.asset.json";
import kwanjulaPackaging from "@/assets/portfolio/kwanjula-gift-packaging.asset.json";
import workwear from "@/assets/portfolio/workwear-uniforms.asset.json";
import businessPackaging from "@/assets/portfolio/business-packaging.asset.json";
import bluePackaging from "@/assets/portfolio/blue-packaging-set.asset.json";
import ceramicMug from "@/assets/portfolio/branded-ceramic-mug.asset.json";
import globalPaintsTruck from "@/assets/portfolio/global-paints-truck.asset.json";
import tileAdhesiveTruck from "@/assets/portfolio/tile-adhesive-truck.asset.json";
import realMagicTruck from "@/assets/portfolio/real-magic-truck.asset.json";
import elgonWaterTruck from "@/assets/portfolio/elgon-water-truck.asset.json";
import restaurantPackagingSet from "@/assets/portfolio/restaurant-packaging-set.asset.json";
import cafeShopfrontSignage from "@/assets/portfolio/cafe-shopfront-signage.asset.json";
import energyStoreSignage from "@/assets/portfolio/energy-store-signage.asset.json";
import onTheGoWallDisplay from "@/assets/portfolio/on-the-go-wall-display.asset.json";
import menuBookCollection from "@/assets/portfolio/menu-book-collection.asset.json";
import popupBanner from "@/assets/portfolio/popup-display-banner.png.asset.json";
import pharmacyTotem from "@/assets/portfolio/pharmacy-totem-sign.png.asset.json";
import ivytusPackaging from "@/assets/portfolio/ivytus-syrup-packaging.png.asset.json";
import travelRollups from "@/assets/portfolio/travel-rollup-banners.png.asset.json";
import schoolDirectional from "@/assets/portfolio/school-directional-sign.png.asset.json";
import astelaNeon from "@/assets/portfolio/astela-neon-sign.png.asset.json";
import coughSyrup from "@/assets/portfolio/cough-syrup-packaging.png.asset.json";
import boxPyramid from "@/assets/portfolio/packaging-box-pyramid.png.asset.json";
import dryCleanersSign from "@/assets/portfolio/dry-cleaners-signboard.png.asset.json";
import herbalDisplay from "@/assets/portfolio/herbal-product-display.png.asset.json";
import signageCutouts from "@/assets/portfolio/signage-cutouts.png.asset.json";
import clinicSignage from "@/assets/portfolio/clinic-garden-signage.png.asset.json";
import promoVan from "@/assets/portfolio/promotional-van.png.asset.json";
import gadgetBags from "@/assets/portfolio/gadget-shop-bags.png.asset.json";
import safetyGear from "@/assets/portfolio/safety-gear.png.asset.json";
import receptionSign from "@/assets/portfolio/reception-sign.png.asset.json";
import stationerySuite from "@/assets/portfolio/stationery-suite.png.asset.json";
import largeFormatPrinter from "@/assets/portfolio/large-format-printer.png.asset.json";
import gentsHubSignage from "@/assets/portfolio/gents-hub-signage.png.asset.json";
import schoolSignboard from "@/assets/portfolio/school-signboard.png.asset.json";
import tshirtPrinting from "@/assets/portfolio/tshirt-printing.png.asset.json";
import takeawayPackaging from "@/assets/portfolio/takeaway-packaging.png.asset.json";
import pharmacyBag from "@/assets/portfolio/pharmacy-bag.png.asset.json";
import concertTruck from "@/assets/portfolio/concert-truck.png.asset.json";
import brandedEventTent from "@/assets/portfolio/branded-event-tent.png.asset.json";
import tileAdhesiveDisplay from "@/assets/portfolio/tile-adhesive-display.png.asset.json";
import pizzaBoxBranding from "@/assets/portfolio/pizza-box-branding.png.asset.json";
import whiteGiftBags from "@/assets/portfolio/white-gift-bags.png.asset.json";
import famoSafetyGear from "@/assets/portfolio/famo-safety-gear.png.asset.json";
import printerServicing from "@/assets/portfolio/printer-servicing.png.asset.json";
import bannersFlagsLineup from "@/assets/portfolio/banners-flags-lineup.png.asset.json";
import tunafesTruck from "@/assets/portfolio/tunafes-truck.png.asset.json";
import uipeSafetyGear from "@/assets/portfolio/uipe-safety-gear.png.asset.json";
import yellowBag from "@/assets/portfolio/yellow-shopping-bag.png.asset.json";

export const workPhotos = {
  globalPaintsTruck: globalPaintsTruck.url,
  tileAdhesiveTruck: tileAdhesiveTruck.url,
  realMagicTruck: realMagicTruck.url,
  elgonWaterTruck: elgonWaterTruck.url,
  restaurantPackagingSet: restaurantPackagingSet.url,
  cafeShopfrontSignage: cafeShopfrontSignage.url,
  energyStoreSignage: energyStoreSignage.url,
  onTheGoWallDisplay: onTheGoWallDisplay.url,
  menuBookCollection: menuBookCollection.url,

  corporateMerchandise: corporateMerchandise.url,
  hospitalityUniforms: hospitalityUniforms.url,
  corporateWaistcoats: corporateWaistcoats.url,
  paperBags: paperBags.url,
  kwanjulaPackaging: kwanjulaPackaging.url,
  workwear: workwear.url,
  businessPackaging: businessPackaging.url,
  bluePackaging: bluePackaging.url,
  ceramicMug: ceramicMug.url,
  brandedEventTent: brandedEventTent.url,
  tileAdhesiveDisplay: tileAdhesiveDisplay.url,
  pizzaBoxBranding: pizzaBoxBranding.url,
  whiteGiftBags: whiteGiftBags.url,
  famoSafetyGear: famoSafetyGear.url,
  printerServicing: printerServicing.url,
  bannersFlagsLineup: bannersFlagsLineup.url,
  tunafesTruck: tunafesTruck.url,
  uipeSafetyGear: uipeSafetyGear.url,
  concertTruck: concertTruck.url,
  stationerySuite: stationerySuite.url,
  largeFormatPrinter: largeFormatPrinter.url,
  boxPyramid: boxPyramid.url,
  astelaNeon: astelaNeon.url,
  takeawayPackaging: takeawayPackaging.url,
};

export const studio = signage.url;
export const heroPhoto = heroCollage.url;
export const bambooPhoto = bamboo.url;
export const whatsapp = (
  message = "Hello IMANET Concepts, I would like to enquire about your printing services.",
) => `https://wa.me/256703779656?text=${encodeURIComponent(message)}`;
export const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About us", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;
export const services = [
  {
    name: "Fleet Branding",
    icon: Truck,
    image: globalPaintsTruck.url,
    imageAlt: "Global Paints delivery truck with full-body branding",
    description: "Truck, van and car graphics that turn every journey into an advert.",
  },
  {
    name: "Corporate Branding & 3D Signages",
    icon: Palette,
    image: receptionSign.url,
    imageAlt: "Glossy branded reception sign",
    description: "Indoor and outdoor branding, 3D letters and illuminated logos for your premises.",
  },
  {
    name: "Packaging Solutions",
    icon: Package,
    image: restaurantPackagingSet.url,
    imageAlt: "Bajuka Restaurant branded pizza box, paper bag and takeaway boxes",
    description: "Food packaging, custom boxes, paper, non-woven, gift and Kwanjula bags.",
    sections: [
      { title: "Food packaging", text: "Pizza boxes, burger boxes and takeaway packs.", image: pizzaBoxBranding.url, alt: "Beblu branded pizza boxes" },
      { title: "Custom boxes", text: "Printed product boxes and corrugated cartons.", image: boxPyramid.url, alt: "A pyramid of custom printed boxes" },
      { title: "Paper bags", text: "Kraft and laminated bags with rope or flat handles.", image: paperBags.url, alt: "A collection of branded paper bags" },
      { title: "Non-woven bags", text: "Reusable fabric bags printed with your logo.", image: gadgetBags.url, alt: "Branded gadget shop bags" },
      { title: "Shopping & gift bags", text: "Retail and gift bags that customers keep.", image: whiteGiftBags.url, alt: "Branded white gift bags" },
      { title: "Kwanjula packaging", text: "Elegant ceremony bags and gift packaging.", image: kwanjulaPackaging.url, alt: "Kwanjula gift packaging" },
    ],
  },
  {
    name: "Banners & Signages",
    icon: Flag,
    image: bannersFlagsLineup.url,
    imageAlt: "Roll-up banners and teardrop flags lined up",
    description: "Roll-ups, teardrop flags, shopfront signs and event displays.",
  },
  {
    name: "Corporate Uniforms & Workwear",
    icon: Shirt,
    image: hospitalityUniforms.url,
    imageAlt: "Branded hospitality uniforms",
    description: "Hospitality wear, corporate shirts, waistcoats and workwear your team is proud to wear.",
  },
  {
    name: "Digital & Large Format Printing",
    icon: Printer,
    image: largeFormatPrinter.url,
    imageAlt: "Large format printer producing a full-colour ice cream banner",
    description: "Brochures, stationery, billboards, wall graphics and backdrops printed sharp.",
  },
  {
    name: "Corporate Gifts & Promotional Merchandise",
    icon: Gift,
    image: corporateMerchandise.url,
    imageAlt: "Branded pens and a personalised travel tumbler",
    description: "Mugs, pens, tumblers and gift sets that keep your brand in everyday use.",
  },
  {
    name: "Safetywear",
    icon: HardHat,
    image: famoSafetyGear.url,
    imageAlt: "FAMO Engineering branded safety gear",
    description: "Reflective vests, coveralls and helmets branded with your logo.",
  },
  {
    name: "Printer Repair & Servicing",
    icon: Printer,
    image: printerRepair.url,
    imageAlt: "Technician servicing an open office printer with tools nearby",
    description: "Printer fault diagnosis, repairs, preventive servicing, cartridges and inks matched to your machine.",
  },
];

/** Old service URLs that moved when the services were reorganised. */
export const serviceRedirects: Record<string, string> = {
  "vehicle-branding": "fleet-branding",
  "corporate-branding": "corporate-branding-and-3d-signages",
  "packaging": "packaging-solutions",
  "paper-bags": "packaging-solutions",
  "signage-and-banners": "banners-and-signages",
  "large-format-printing": "digital-and-large-format-printing",
  "digital-printing": "digital-and-large-format-printing",
  "restaurant-menus": "digital-and-large-format-printing",
  "labels-and-stickers": "digital-and-large-format-printing",
  "promotional-merchandise": "corporate-gifts-and-promotional-merchandise",
};
export const products = [
  {
    name: "Branded paper bags",
    category: "Packaging",
    image: paperBags.url,
    description: "A memorable carry-home experience. Custom sizes, handles and finishes.",
    detail: "Custom sizes · Matte & gloss",
  },
  {
    name: "Business cards & stationery",
    category: "Printing",
    image: stationerySuite.url,
    description: "Make every introduction count with beautifully finished brand essentials.",
    detail: "Premium paper · Full colour",
  },
  {
    name: "Restaurant menus",
    category: "Printing",
    image: menuBookCollection.url,
    description: "A beautiful first impression before the first bite. Made for your table.",
    detail: "Bound & folded · Durable finishes",
  },
  {
    name: "Corporate gift sets",
    category: "Merchandise",
    image: bamboo.url,
    description: "Everyday objects, extraordinary brand recall. Curated for your people.",
    detail: "Custom branding · Gift-ready",
  },
  {
    name: "Custom packaging boxes",
    category: "Packaging",
    image: restaurantPackagingSet.url,
    description: "Protect your product and elevate your presentation with custom boxes.",
    detail: "Bespoke dimensions · Quality board",
  },
  {
    name: "Branded ceramic mugs",
    category: "Merchandise",
    image: ceramicMug.url,
    description: "Custom-printed ceramic mugs that put your brand on every desk and coffee table.",
    detail: "Custom artwork · Everyday essentials",
  },
  {
    name: "Hospitality uniforms",
    category: "Merchandise",
    image: hospitalityUniforms.url,
    description: "Coordinated branded uniforms for restaurants, cafés and hospitality teams.",
    detail: "Team branding · Hospitality wear",
  },
  {
    name: "Corporate waistcoats",
    category: "Merchandise",
    image: corporateWaistcoats.url,
    description: "Smart, coordinated waistcoats for customer-facing staff and event teams.",
    detail: "Coordinated styles · Team identity",
  },
  {
    name: "Company workwear",
    category: "Merchandise",
    image: workwear.url,
    description: "Company coveralls and branded work shirts for teams on the job.",
    detail: "Branded shirts · Coveralls",
  },
  {
    name: "Kwanjula gift packaging",
    category: "Packaging",
    image: kwanjulaPackaging.url,
    description: "Personalised presentation bags and gift packaging for introduction ceremonies and celebrations.",
    detail: "Personalised artwork · Occasion packaging",
  },
  {
    name: "Branded pens & tumblers",
    category: "Merchandise",
    image: corporateMerchandise.url,
    description: "Useful promotional pieces, finished with your business name and identity.",
    detail: "Custom branding · Corporate giveaways",
  },
];
export const portfolioProjects = [
  {
    name: "Splash Kachupa event tent and backdrop",
    category: "Branding",
    image: brandedEventTent.url,
    description:
      "A branded pop-up tent, counter and wall backdrop that turn a product launch into a full brand experience.",
    format: "Event branding",
    width: 762,
    height: 516,
  },
  {
    name: "Tile adhesive shop display",
    category: "Signage",
    image: tileAdhesiveDisplay.url,
    description:
      "A branded shelf display with a printed header board that sells the product right at the point of purchase.",
    format: "Point-of-sale display",
    width: 543,
    height: 724,
  },
  {
    name: "Beblu pizza box branding",
    category: "Packaging",
    image: pizzaBoxBranding.url,
    description:
      "Printed pizza boxes that carry the restaurant's brand to every door.",
    format: "Food packaging",
    width: 620,
    height: 635,
  },
  {
    name: "Branded white gift bags",
    category: "Packaging",
    image: whiteGiftBags.url,
    description:
      "Clean white paper gift bags printed with the client's logo for events and retail.",
    format: "Paper bags",
    width: 554,
    height: 710,
  },
  {
    name: "FAMO Engineering branded safety gear",
    category: "Merchandise",
    image: famoSafetyGear.url,
    description:
      "Reflective workwear and helmets branded for an engineering crew on site.",
    format: "Branded safety wear",
    width: 768,
    height: 512,
  },
  {
    name: "Office printer servicing",
    category: "Printing",
    image: printerServicing.url,
    description:
      "Our technician servicing an office printer so your daily printing keeps running smoothly.",
    format: "Printer support",
    width: 768,
    height: 512,
  },
  {
    name: "Promotional banners and flags",
    category: "Signage",
    image: bannersFlagsLineup.url,
    description:
      "A lineup of roll-up banners and feather flags printed for outdoor and indoor promotions.",
    format: "Banners & flags",
    width: 768,
    height: 512,
  },
  {
    name: "Tunafes advertising truck",
    category: "Branding",
    image: tunafesTruck.url,
    description:
      "Full truck branding that turns every delivery route into a moving advert.",
    format: "Vehicle branding",
    width: 1016,
    height: 387,
  },
  {
    name: "UIPE corporate safety gear",
    category: "Merchandise",
    image: uipeSafetyGear.url,
    description:
      "A matching set of branded coveralls, reflector vests and helmets for a corporate team.",
    format: "Branded safety wear",
    width: 768,
    height: 512,
  },
  {
    name: "Travel roll-up banners",
    category: "Printing",
    image: travelRollups.url,
    description:
      "A matching pair of pull-up banners for a travel company, sharing its vision, mission and values.",
    format: "Roll-up banners",
    width: 600,
    height: 656,
  },
  {
    name: "Pop-up event display",
    category: "Printing",
    image: popupBanner.url,
    description:
      "A portable pop-up display banner for a national clean cooking campaign, set up in minutes at any event.",
    format: "Event display",
    width: 610,
    height: 645,
  },
  {
    name: "Pharmacy totem sign",
    category: "Signage",
    image: pharmacyTotem.url,
    description:
      "A freestanding pharmacy totem sign listing its agent banking partners and welcoming customers in.",
    format: "Totem signage",
    width: 498,
    height: 790,
  },
  {
    name: "School directional sign",
    category: "Signage",
    image: schoolDirectional.url,
    description:
      "A lit directional sign that guides visitors to the school, day and night.",
    format: "Directional signage",
    width: 543,
    height: 724,
  },
  {
    name: "Ivytus syrup packaging",
    category: "Packaging",
    image: ivytusPackaging.url,
    description:
      "A printed carton and bottle label for a cough syrup, designed as one consistent product range.",
    format: "Product packaging",
    width: 768,
    height: 512,
  },
  {
    name: "Enkuuka promotional van",
    category: "Branding",
    image: promoVan.url,
    description:
      "Full vehicle branding for an end-of-year Enkuuka promotion, turning a van into a moving event poster.",
    format: "Vehicle branding",
    width: 768,
    height: 512,
  },
  {
    name: "Astela neon sign",
    category: "Signage",
    image: astelaNeon.url,
    description:
      "An illuminated neon sign that keeps the brand glowing and visible long after dark.",
    format: "Neon signage",
    width: 543,
    height: 724,
  },
  {
    name: "DoctorPlus clinic signage",
    category: "Signage",
    image: clinicSignage.url,
    description:
      "Outdoor clinic signage set into the landscape for a welcoming, easy-to-find entrance.",
    format: "Outdoor signage",
    width: 543,
    height: 724,
  },
  {
    name: "Cut-out logo signage",
    category: "Signage",
    image: signageCutouts.url,
    description:
      "Precision cut-out logo lettering for DoctorPlus and Moonlight, ready for wall mounting.",
    format: "Dimensional lettering",
    width: 600,
    height: 656,
  },
  {
    name: "Dapper Dry Cleaners signboard",
    category: "Signage",
    image: dryCleanersSign.url,
    description:
      "A clean, bold shop signboard that tells passers-by exactly what the business does.",
    format: "Shop signboard",
    width: 543,
    height: 724,
  },
  {
    name: "FAMO Engineering safety gear",
    category: "Merchandise",
    image: safetyGear.url,
    description:
      "Branded hi-vis vests, helmets and workwear for an engineering crew on site.",
    format: "Safety wear",
    width: 768,
    height: 512,
  },
  {
    name: "Medicine packaging and labels",
    category: "Packaging",
    image: coughSyrup.url,
    description:
      "Bottle labels and a matching printed carton for a cough syrup, clear, compliant and shelf-ready.",
    format: "Product packaging",
    width: 656,
    height: 600,
  },
  {
    name: "Herbal product display",
    category: "Packaging",
    image: herbalDisplay.url,
    description:
      "Branded boxes and labels for a herbal remedy range, finished to stand out on the shelf.",
    format: "Product packaging",
    width: 543,
    height: 724,
  },
  {
    name: "Custom printed boxes",
    category: "Packaging",
    image: boxPyramid.url,
    description:
      "A colourful range of custom printed boxes in different sizes and designs.",
    format: "Box printing",
    width: 627,
    height: 627,
  },
  {
    name: "Gadget shop paper bags",
    category: "Packaging",
    image: gadgetBags.url,
    description:
      "Full-colour branded carrier bags with QR code and contacts for a phone and gadget shop.",
    format: "Paper bag branding",
    width: 768,
    height: 512,
  },
  {
    name: "Spice Diana concert truck",
    category: "Branding",
    image: concertTruck.url,
    description:
      "Event truck branding that keeps a concert promotion visible long after sunset.",
    format: "Truck branding",
    width: 834,
    height: 472,
  },
  {
    name: "Corporate stationery suite",
    category: "Printing",
    image: stationerySuite.url,
    description:
      "Letterheads, business cards, envelopes and folders finished in one consistent identity.",
    format: "Stationery printing",
    width: 669,
    height: 588,
  },
  {
    name: "Large format banner production",
    category: "Printing",
    image: largeFormatPrinter.url,
    description:
      "A full-colour dessert banner coming off our large format printer, sharp and vibrant at full size.",
    format: "Large format printing",
    width: 543,
    height: 724,
  },
  {
    name: "Custom T-shirt printing",
    category: "Merchandise",
    image: tshirtPrinting.url,
    description:
      "Bold printed T-shirts for teams, campaigns and events, produced in our studio.",
    format: "T-shirt printing",
    width: 519,
    height: 759,
  },
  {
    name: "Gent's Hub shopfront signage",
    category: "Signage",
    image: gentsHubSignage.url,
    description:
      "Shopfront signage fabricated and installed on site for a clean, confident storefront.",
    format: "Shopfront signage",
    width: 836,
    height: 471,
  },
  {
    name: "School ICT laboratory signboard",
    category: "Signage",
    image: schoolSignboard.url,
    description:
      "A durable outdoor signboard for a school's ICT laboratory, built for clear, lasting identification.",
    format: "Outdoor signboard",
    width: 768,
    height: 512,
  },
  {
    name: "Glossy reception sign",
    category: "Signage",
    image: receptionSign.url,
    description:
      "A glossy branded reception sign that greets visitors with a polished first impression.",
    format: "Reception signage",
    width: 543,
    height: 724,
  },
  {
    name: "Premium takeaway packaging",
    category: "Packaging",
    image: takeawayPackaging.url,
    description:
      "Branded takeaway boxes, cups and bags that carry a restaurant's identity out the door.",
    format: "Takeaway packaging",
    width: 627,
    height: 627,
  },
  {
    name: "Pharmacy prescription bag",
    category: "Packaging",
    image: pharmacyBag.url,
    description:
      "Branded paper prescription bags for a pharmacy, practical and professional at the counter.",
    format: "Paper bag branding",
    width: 768,
    height: 512,
  },
  {
    name: "Yellow branded shopping bag",
    category: "Packaging",
    image: yellowBag.url,
    description:
      "A bright branded shopping bag that turns every purchase into a walking advert.",
    format: "Paper bag branding",
    width: 604,
    height: 652,
  },
  {
    name: "Global Paints fleet truck",
    category: "Branding",
    image: globalPaintsTruck.url,
    description:
      "Full-body truck branding with product range, bold colour blocking and a logo visible from across the road.",
    format: "Truck branding",
    width: 1600,
    height: 901,
  },
  {
    name: "Tile adhesive trailer graphics",
    category: "Branding",
    image: tileAdhesiveTruck.url,
    description:
      "Large-format side graphics turning a heavy trailer into a product billboard for a construction brand.",
    format: "Truck branding",
    width: 1448,
    height: 1086,
  },
  {
    name: "Real Magic delivery truck",
    category: "Branding",
    image: realMagicTruck.url,
    description:
      "High-impact beverage branding wrapped around an open-sided delivery truck.",
    format: "Truck branding",
    width: 1448,
    height: 1086,
  },
  {
    name: "Elgon Bottling Company truck",
    category: "Branding",
    image: elgonWaterTruck.url,
    description:
      "Clean, product-led water truck graphics with contact details for distribution on every route.",
    format: "Truck branding",
    width: 1600,
    height: 901,
  },
  {
    name: "Restaurant packaging set",
    category: "Packaging",
    image: restaurantPackagingSet.url,
    description:
      "A matching set of pizza boxes, kraft bags and takeaway boxes carrying one restaurant identity.",
    format: "Custom packaging",
    width: 1498,
    height: 1050,
  },
  {
    name: "Café shopfront signage",
    category: "Signage",
    image: cafeShopfrontSignage.url,
    description:
      "Exterior shopfront signage and window graphics for a roadside café.",
    format: "Shopfront signage",
    width: 1600,
    height: 900,
  },
  {
    name: "Illuminated store signage",
    category: "Signage",
    image: energyStoreSignage.url,
    description:
      "Bold illuminated letters and bright interior branding for a convenience store.",
    format: "Interior signage",
    width: 1600,
    height: 900,
  },
  {
    name: "On the go wall display",
    category: "Signage",
    image: onTheGoWallDisplay.url,
    description:
      "A branded retail wall display with dimensional lettering and product shelving.",
    format: "Retail display",
    width: 900,
    height: 1600,
  },
  {
    name: "Bound menu books",
    category: "Printing",
    image: menuBookCollection.url,
    description:
      "Hard-cover menu books with gold corners and full-colour food photography inside.",
    format: "Menu printing",
    width: 720,
    height: 1280,
  },
  {
    name: "Restaurant menu collection",
    category: "Printing",
    image: restaurantMenus.url,
    description:
      "A coordinated collection of restaurant menus, with bold typography and a distinctive black-and-gold finish.",
    format: "Restaurant stationery",
    width: 1200,
    height: 896,
  },
  {
    name: "Branded corporate tumbler",
    category: "Merchandise",
    image: tumbler.url,
    description:
      "Corporate identity applied to a reusable travel tumbler, combining everyday utility with brand visibility.",
    format: "Promotional merchandise",
    width: 1280,
    height: 965,
  },
  {
    name: "Commercial fleet branding",
    category: "Branding",
    image: vehicle.url,
    description:
      "Large-format vehicle graphics that transform a commercial truck into a moving brand touchpoint.",
    format: "Vehicle graphics",
    width: 1280,
    height: 954,
  },
  {
    name: "A beautifully presented menu",
    category: "Printing",
    image: printedMenu.url,
    description:
      "Printed menu pages with a clean layout, food photography and carefully considered presentation.",
    format: "Menu printing",
    width: 1200,
    height: 896,
  },
  {
    name: "Wedding venue roll-up display",
    category: "Signage",
    image: wedding.url,
    description:
      "A portable roll-up display for a wedding venue, combining event imagery and clear service information.",
    format: "Roll-up display",
    width: 643,
    height: 1600,
  },
  {
    name: "Automotive business display",
    category: "Signage",
    image: garage.url,
    description:
      "A roll-up display featuring automotive services, business information and an eye-catching visual hierarchy.",
    format: "Roll-up display",
    width: 643,
    height: 1600,
  },
  {
    name: "Outdoor feather flag",
    category: "Signage",
    image: flag.url,
    description:
      "A tall feather flag with a high-contrast identity designed to catch attention outdoors.",
    format: "Outdoor display",
    width: 720,
    height: 1456,
  },
  {
    name: "Product information brochure",
    category: "Printing",
    image: brochure.url,
    description:
      "A colourful printed brochure combining product information, photography and a structured page layout.",
    format: "Brochure printing",
    width: 1200,
    height: 896,
  },
  {
    name: "Dimensional business signage",
    category: "Signage",
    image: signage.url,
    description:
      "A branded business sign with dimensional elements for a clear and recognisable presence.",
    format: "Business signage",
    width: 1200,
    height: 896,
  },
  {
    name: "Branded retail paper bag",
    category: "Packaging",
    image: retailBag.url,
    description:
      "A branded paper shopping bag with cord handles and a clean, understated retail identity.",
    format: "Paper bag branding",
    width: 896,
    height: 1200,
  },
];
export function pageHead(title: string, description: string, path: string, schemas: object[] = []) {
  return {
    scripts: schemas.map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema) })),
    meta: [
      { title: `${title} | IMANET Concepts` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | IMANET Concepts` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl(path) },
      { name: "twitter:title", content: `${title} | IMANET Concepts` },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: siteUrl(path) }],
  };
}

// Owner-supplied positioning copy (Dec 2026) — shared by the homepage and About page.
export const slogan = "High Impact Quality. Everyday Reliability. Highly Affordable";

export const statement = {
  headline: "We Don’t Just Build Your Brand, We Dress It, Wrap It, Protect It, and Power It.",
  body: "We believe a great business should look as sharp on the highway as it does in the boardroom and run just as smoothly behind the scenes. Why juggle five different vendors when one powerhouse partner can handle your entire business presence from start to finish?",
};

export const whoWeAre = {
  headline: "Creators, builders and tech problem solvers.",
  body: [
    "We are a team of creators, builders, and tech problem solvers based in Kampala. We give businesses a single, reliable partner they can trust for quality, speed, and innovation.",
    "Whether you are launching a new product, putting a fleet on the road, outfitting your crew, or upgrading your digital backbone, we bridge the gap between how your brand looks and how your business operates.",
  ],
};

export const differentiators = [
  {
    title: "One Roof, Zero Headaches",
    text: "Consistent colors, reliable timelines, and a single point of contact across your physical branding, gear, and tech.",
  },
  {
    title: "Built for the Real World",
    text: "From tough road conditions to busy work sites and demanding networks, everything we deliver is made to perform.",
  },
  {
    title: "Results Over Fluff",
    text: "We focus on practical quality — durable prints, comfortable fabrics, sturdy boxes, and uptime you can count on.",
  },
];

export const audienceSegments = [
  {
    title: "Fleet Operators & Delivery Companies",
    text: "Turn trucks and vans into high-impact moving billboards while keeping drivers sharp in branded uniforms.",
  },
  {
    title: "Manufacturing, Construction & Engineering",
    text: "Compliant, heavy-duty safety wear, durable workwear, and rock-solid IT infrastructure to keep operations running without downtime.",
  },
  {
    title: "Product-Driven Businesses",
    text: "Standout packaging, cohesive brand identity, and reliable tech systems from warehouse to checkout.",
  },
  {
    title: "Growing Corporate Offices & Service Providers",
    text: "Upgrade your visual identity, outfit front-line staff, and secure your networks and daily tech workflows.",
  },
  {
    title: "Schools, Hotels & Organizations",
    text: "Unified staff uniforms, clear signage, branded materials, and dependable IT support.",
  },
  {
    title: "Startups & Emerging Entrepreneurs",
    text: "Launch looking established from day one — without the stress of managing six separate suppliers.",
  },
];
