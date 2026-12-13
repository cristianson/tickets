import type { StaticImageData } from "next/image";

import warsawFront from "@/assets/tickets/warsaw/warsaw_front.webp";
import warsawBack from "@/assets/tickets/warsaw/warsaw_back.webp";
import warsawMapLight from "@/assets/maps/light/bg_warsaw.webp";
import warsawMapDark from "@/assets/maps/dark/bg_warsaw.webp";
import warsawMapLightMobile from "@/assets/maps/mobile/light/bg_warsaw.webp";
import warsawMapDarkMobile from "@/assets/maps/mobile/dark/bg_warsaw.webp";
import amsterdamFront from "@/assets/tickets/amsterdam/amsterdam_front.webp";
import amsterdamBack from "@/assets/tickets/amsterdam/amsterdam_back.webp";
import amsterdamMapLight from "@/assets/maps/light/bg_amsterdam.webp";
import amsterdamMapDark from "@/assets/maps/dark/bg_amsterdam.webp";
import amsterdamMapLightMobile from "@/assets/maps/mobile/light/bg_amsterdam.webp";
import amsterdamMapDarkMobile from "@/assets/maps/mobile/dark/bg_amsterdam.webp";
import berlinFront from "@/assets/tickets/berlin/berlin_front.webp";
import berlinBack from "@/assets/tickets/berlin/berlin_back.webp";
import berlinMapLight from "@/assets/maps/light/bg_berlin.webp";
import berlinMapDark from "@/assets/maps/dark/bg_berlin.webp";
import berlinMapLightMobile from "@/assets/maps/mobile/light/bg_berlin.webp";
import berlinMapDarkMobile from "@/assets/maps/mobile/dark/bg_berlin.webp";
import clujFront from "@/assets/tickets/cluj/cluj_front.webp";
import clujBack from "@/assets/tickets/cluj/cluj_back.webp";
import clujMapLight from "@/assets/maps/light/bg_cluj.webp";
import clujMapDark from "@/assets/maps/dark/bg_cluj.webp";
import clujMapLightMobile from "@/assets/maps/mobile/light/bg_cluj.webp";
import clujMapDarkMobile from "@/assets/maps/mobile/dark/bg_cluj.webp";
import hamburgFront from "@/assets/tickets/hamburg/hamburg_front.webp";
import hamburgBack from "@/assets/tickets/hamburg/hamburg_back.webp";
import hamburgMapLight from "@/assets/maps/light/bg_hamburg.webp";
import hamburgMapDark from "@/assets/maps/dark/bg_hamburg.webp";
import hamburgMapLightMobile from "@/assets/maps/mobile/light/bg_hamburg.webp";
import hamburgMapDarkMobile from "@/assets/maps/mobile/dark/bg_hamburg.webp";
import munichFront from "@/assets/tickets/munich/munich_front.webp";
import munichBack from "@/assets/tickets/munich/munich_back.webp";
import munichMapLight from "@/assets/maps/light/bg_munich.webp";
import munichMapDark from "@/assets/maps/dark/bg_munich.webp";
import munichMapLightMobile from "@/assets/maps/mobile/light/bg_munich.webp";
import munichMapDarkMobile from "@/assets/maps/mobile/dark/bg_munich.webp";
import funchalFront from "@/assets/tickets/funchal/funchal_front.webp";
import funchalBack from "@/assets/tickets/funchal/funchal_back.webp";
import funchalMapLight from "@/assets/maps/light/bg_funchal.webp";
import funchalMapDark from "@/assets/maps/dark/bg_funchal.webp";
import funchalMapLightMobile from "@/assets/maps/mobile/light/bg_funchal.webp";
import funchalMapDarkMobile from "@/assets/maps/mobile/dark/bg_funchal.webp";
import bucharestFront from "@/assets/tickets/bucharest/bucharest_front.webp";
import bucharestBack from "@/assets/tickets/bucharest/bucharest_back.webp";
import bucharestMapLight from "@/assets/maps/light/bg_bucharest.webp";
import bucharestMapDark from "@/assets/maps/dark/bg_bucharest.webp";
import bucharestMapLightMobile from "@/assets/maps/mobile/light/bg_bucharest.webp";
import bucharestMapDarkMobile from "@/assets/maps/mobile/dark/bg_bucharest.webp";
import dublinFront from "@/assets/tickets/dublin/dublin_front.webp";
import dublinBack from "@/assets/tickets/dublin/dublin_back.webp";
import dublinMapLight from "@/assets/maps/light/bg_dublin.webp";
import dublinMapDark from "@/assets/maps/dark/bg_dublin.webp";
import dublinMapLightMobile from "@/assets/maps/mobile/light/bg_dublin.webp";
import dublinMapDarkMobile from "@/assets/maps/mobile/dark/bg_dublin.webp";
import pragueFront from "@/assets/tickets/prague/prague_front.webp";
import pragueBack from "@/assets/tickets/prague/prague_back.webp";
import pragueMapLight from "@/assets/maps/light/bg_prague.webp";
import pragueMapDark from "@/assets/maps/dark/bg_prague.webp";
import pragueMapLightMobile from "@/assets/maps/mobile/light/bg_prague.webp";
import pragueMapDarkMobile from "@/assets/maps/mobile/dark/bg_prague.webp";
import galleFront from "@/assets/tickets/galle/galle_front.webp";
import galleBack from "@/assets/tickets/galle/galle_back.webp";
import galleMapLight from "@/assets/maps/light/bg_galle.webp";
import galleMapDark from "@/assets/maps/dark/bg_galle.webp";
import galleMapLightMobile from "@/assets/maps/mobile/light/bg_galle.webp";
import galleMapDarkMobile from "@/assets/maps/mobile/dark/bg_galle.webp";

// Images are statically imported so Next.js knows their dimensions (no layout
// shift), generates blur placeholders, and serves them from content-hashed,
// immutable-cached URLs.
export type CityData = {
  city: string;
  // Matches the maps' file names (bg_<slug>), e.g. for lib/mapVariants.json.
  slug: string;
  transport: string;
  ticketImage: {
    front: StaticImageData;
    back: StaticImageData;
  };
  backgroundImage: {
    light: StaticImageData;
    dark: StaticImageData;
  };
  // The middle of each map, shown on phones (generated by optimize-images).
  mobileBackgroundImage: {
    light: StaticImageData;
    dark: StaticImageData;
  };
};

const Cities: CityData[] = [
  {
    city: "Warsaw, Poland",
    slug: "warsaw",
    transport: "Train",
    ticketImage: { front: warsawFront, back: warsawBack },
    backgroundImage: { light: warsawMapLight, dark: warsawMapDark },
    mobileBackgroundImage: { light: warsawMapLightMobile, dark: warsawMapDarkMobile },
  },
  {
    city: "Amsterdam, Netherlands",
    slug: "amsterdam",
    transport: "Train",
    ticketImage: { front: amsterdamFront, back: amsterdamBack },
    backgroundImage: { light: amsterdamMapLight, dark: amsterdamMapDark },
    mobileBackgroundImage: { light: amsterdamMapLightMobile, dark: amsterdamMapDarkMobile },
  },
  {
    city: "Berlin, Germany",
    slug: "berlin",
    transport: "Train",
    ticketImage: { front: berlinFront, back: berlinBack },
    backgroundImage: { light: berlinMapLight, dark: berlinMapDark },
    mobileBackgroundImage: { light: berlinMapLightMobile, dark: berlinMapDarkMobile },
  },
  {
    city: "Cluj-Napoca, Romania",
    slug: "cluj",
    transport: "Bus",
    ticketImage: { front: clujFront, back: clujBack },
    backgroundImage: { light: clujMapLight, dark: clujMapDark },
    mobileBackgroundImage: { light: clujMapLightMobile, dark: clujMapDarkMobile },
  },
  {
    city: "Hamburg, Germany",
    slug: "hamburg",
    transport: "Train",
    ticketImage: { front: hamburgFront, back: hamburgBack },
    backgroundImage: { light: hamburgMapLight, dark: hamburgMapDark },
    mobileBackgroundImage: { light: hamburgMapLightMobile, dark: hamburgMapDarkMobile },
  },
  {
    city: "Munich, Germany",
    slug: "munich",
    transport: "Train",
    ticketImage: { front: munichFront, back: munichBack },
    backgroundImage: { light: munichMapLight, dark: munichMapDark },
    mobileBackgroundImage: { light: munichMapLightMobile, dark: munichMapDarkMobile },
  },
  {
    city: "Funchal Madeira, Portugal",
    slug: "funchal",
    transport: "Bus",
    ticketImage: { front: funchalFront, back: funchalBack },
    backgroundImage: { light: funchalMapLight, dark: funchalMapDark },
    mobileBackgroundImage: { light: funchalMapLightMobile, dark: funchalMapDarkMobile },
  },
  {
    city: "Bucharest, Romania",
    slug: "bucharest",
    transport: "All public transport",
    ticketImage: { front: bucharestFront, back: bucharestBack },
    backgroundImage: { light: bucharestMapLight, dark: bucharestMapDark },
    mobileBackgroundImage: { light: bucharestMapLightMobile, dark: bucharestMapDarkMobile },
  },
  {
    city: "Dublin, Ireland",
    slug: "dublin",
    transport: "Train",
    ticketImage: { front: dublinFront, back: dublinBack },
    backgroundImage: { light: dublinMapLight, dark: dublinMapDark },
    mobileBackgroundImage: { light: dublinMapLightMobile, dark: dublinMapDarkMobile },
  },
  {
    city: "Prague, Czech Republic",
    slug: "prague",
    transport: "All public transport",
    ticketImage: { front: pragueFront, back: pragueBack },
    backgroundImage: { light: pragueMapLight, dark: pragueMapDark },
    mobileBackgroundImage: { light: pragueMapLightMobile, dark: pragueMapDarkMobile },
  },
  {
    city: "Galle, Sri Lanka",
    slug: "galle",
    transport: "Train",
    ticketImage: { front: galleFront, back: galleBack },
    backgroundImage: { light: galleMapLight, dark: galleMapDark },
    mobileBackgroundImage: { light: galleMapLightMobile, dark: galleMapDarkMobile },
  },
];

export default Cities;
