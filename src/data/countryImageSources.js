import austria320 from "@/assets/optimized/countries/austria-320.avif";
import austria640 from "@/assets/optimized/countries/austria-640.avif";
import austria960 from "@/assets/optimized/countries/austria-960.avif";
import austria1280 from "@/assets/optimized/countries/austria-1280.avif";
import austria1600 from "@/assets/optimized/countries/austria-1600.avif";
import cyprus320 from "@/assets/optimized/countries/cyprus-320.avif";
import cyprus640 from "@/assets/optimized/countries/cyprus-640.avif";
import cyprus960 from "@/assets/optimized/countries/cyprus-960.avif";
import cyprus1280 from "@/assets/optimized/countries/cyprus-1280.avif";
import cyprus1600 from "@/assets/optimized/countries/cyprus-1600.avif";
import georgia320 from "@/assets/optimized/countries/georgia-320.avif";
import georgia640 from "@/assets/optimized/countries/georgia-640.avif";
import georgia960 from "@/assets/optimized/countries/georgia-960.avif";
import georgia1280 from "@/assets/optimized/countries/georgia-1280.avif";
import georgia1600 from "@/assets/optimized/countries/georgia-1600.avif";
import germany320 from "@/assets/optimized/countries/germany-320.avif";
import germany640 from "@/assets/optimized/countries/germany-640.avif";
import germany960 from "@/assets/optimized/countries/germany-960.avif";
import germany1280 from "@/assets/optimized/countries/germany-1280.avif";
import germany1600 from "@/assets/optimized/countries/germany-1600.avif";
import italy320 from "@/assets/optimized/countries/italy-320.avif";
import italy640 from "@/assets/optimized/countries/italy-640.avif";
import italy960 from "@/assets/optimized/countries/italy-960.avif";
import italy1280 from "@/assets/optimized/countries/italy-1280.avif";
import italy1600 from "@/assets/optimized/countries/italy-1600.avif";
import malta320 from "@/assets/optimized/countries/malta-320.avif";
import malta640 from "@/assets/optimized/countries/malta-640.avif";
import malta960 from "@/assets/optimized/countries/malta-960.avif";
import malta1280 from "@/assets/optimized/countries/malta-1280.avif";
import malta1600 from "@/assets/optimized/countries/malta-1600.avif";
import netherlands320 from "@/assets/optimized/countries/netherlands-320.avif";
import netherlands640 from "@/assets/optimized/countries/netherlands-640.avif";
import netherlands960 from "@/assets/optimized/countries/netherlands-960.avif";
import netherlands1280 from "@/assets/optimized/countries/netherlands-1280.avif";
import netherlands1600 from "@/assets/optimized/countries/netherlands-1600.avif";
import uk320 from "@/assets/optimized/countries/uk-320.avif";
import uk640 from "@/assets/optimized/countries/uk-640.avif";
import uk960 from "@/assets/optimized/countries/uk-960.avif";
import uk1280 from "@/assets/optimized/countries/uk-1280.avif";
import uk1600 from "@/assets/optimized/countries/uk-1600.avif";

import austriaFlag64 from "@/assets/optimized/flags/at-64.webp";
import austriaFlag128 from "@/assets/optimized/flags/at-128.webp";
import cyprusFlag64 from "@/assets/optimized/flags/cy-64.webp";
import cyprusFlag128 from "@/assets/optimized/flags/cy-128.webp";
import georgiaFlag64 from "@/assets/optimized/flags/ge-64.webp";
import georgiaFlag128 from "@/assets/optimized/flags/ge-128.webp";
import germanyFlag64 from "@/assets/optimized/flags/de-64.webp";
import germanyFlag128 from "@/assets/optimized/flags/de-128.webp";
import italyFlag64 from "@/assets/optimized/flags/it-64.webp";
import italyFlag128 from "@/assets/optimized/flags/it-128.webp";
import maltaFlag64 from "@/assets/optimized/flags/mt-64.webp";
import maltaFlag128 from "@/assets/optimized/flags/mt-128.webp";
import netherlandsFlag64 from "@/assets/optimized/flags/nl-64.webp";
import netherlandsFlag128 from "@/assets/optimized/flags/nl-128.webp";
import ukFlag64 from "@/assets/optimized/flags/gb-64.webp";
import ukFlag128 from "@/assets/optimized/flags/gb-128.webp";

const imageSet = (variants) =>
  variants.map(([src, width]) => `${src} ${width}w`).join(", ");

const countryImage = (variants, dimensions, flagVariants) => ({
  cardImage: variants[1][0],
  image: variants[4][0],
  imageSrcSet: imageSet(variants),
  imageWidth: dimensions[0],
  imageHeight: dimensions[1],
  flag: flagVariants[1][0],
  flagSrcSet: imageSet(flagVariants),
  flagWidth: 128,
  flagHeight: 128,
});

export const countryImageSources = {
  austria: countryImage(
    [
      [austria320, 320],
      [austria640, 640],
      [austria960, 960],
      [austria1280, 1280],
      [austria1600, 1600],
    ],
    [1920, 1080],
    [[austriaFlag64, 64], [austriaFlag128, 128]],
  ),
  cyprus: countryImage(
    [
      [cyprus320, 320],
      [cyprus640, 640],
      [cyprus960, 960],
      [cyprus1280, 1280],
      [cyprus1600, 1600],
    ],
    [3352, 3893],
    [[cyprusFlag64, 64], [cyprusFlag128, 128]],
  ),
  georgia: countryImage(
    [
      [georgia320, 320],
      [georgia640, 640],
      [georgia960, 960],
      [georgia1280, 1280],
      [georgia1600, 1600],
    ],
    [4000, 2250],
    [[georgiaFlag64, 64], [georgiaFlag128, 128]],
  ),
  germany: countryImage(
    [
      [germany320, 320],
      [germany640, 640],
      [germany960, 960],
      [germany1280, 1280],
      [germany1600, 1600],
    ],
    [3840, 2160],
    [[germanyFlag64, 64], [germanyFlag128, 128]],
  ),
  italy: countryImage(
    [
      [italy320, 320],
      [italy640, 640],
      [italy960, 960],
      [italy1280, 1280],
      [italy1600, 1600],
    ],
    [2083, 3159],
    [[italyFlag64, 64], [italyFlag128, 128]],
  ),
  malta: countryImage(
    [
      [malta320, 320],
      [malta640, 640],
      [malta960, 960],
      [malta1280, 1280],
      [malta1600, 1600],
    ],
    [5943, 3967],
    [[maltaFlag64, 64], [maltaFlag128, 128]],
  ),
  netherlands: countryImage(
    [
      [netherlands320, 320],
      [netherlands640, 640],
      [netherlands960, 960],
      [netherlands1280, 1280],
      [netherlands1600, 1600],
    ],
    [1920, 1440],
    [[netherlandsFlag64, 64], [netherlandsFlag128, 128]],
  ),
  uk: countryImage(
    [
      [uk320, 320],
      [uk640, 640],
      [uk960, 960],
      [uk1280, 1280],
      [uk1600, 1600],
    ],
    [5504, 8256],
    [[ukFlag64, 64], [ukFlag128, 128]],
  ),
};
