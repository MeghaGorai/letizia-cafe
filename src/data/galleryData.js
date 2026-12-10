/**
 * Centralized Gallery Data for La Letizia Café & Restro
 * Auto-loads all images from `gallery img/` and its section-named subfolders
 * using Vite's `import.meta.glob`.
 */

export const GALLERY_CATEGORIES = [
  'All',
  'Moment and Environment',
  'Food Image',
  'Photos and Reviews',
];

export const GALLERY_SECTIONS = [
  {
    category: 'Moment and Environment',
    subtitle:
      'Sunlit rooftop cabanas, emerald neon glasshouse nights, and cozy late-night hangout corners.',
  },
  {
    category: 'Food Image',
    subtitle:
      'Handcrafted mocktails, signature starters, and culinary highlights served fresh to your table.',
  },
  {
    category: 'Photos and Reviews',
    subtitle:
      'Five-star guest testimonials, weekend group moments, and warm Ballygunge hospitality.',
  },
];

// Existing filename -> metadata mappings for root-level images in `gallery img/`
const ROOT_FILE_CATEGORY_MAP = {
  '473624884_1108739094245223_2424659409046063854_n.jpg': 'Moment and Environment',
  '473631040_1108739194245213_3243572379165378006_n.jpg': 'Moment and Environment',
  '472878156_18053599430302432_3152051127191105979_n.jpg': 'Moment and Environment',
  '473582917_1108739244245208_3917173614259192883_n.jpg': 'Moment and Environment',
  '473589607_1108739117578554_4648928340667167994_n.jpg': 'Moment and Environment',
  '473377796_1108739000911899_517711597860447201_n.jpg': 'Moment and Environment',
  '467879353_18048561296302432_2985325505881910628_n.jpg': 'Moment and Environment',
  '486357236_1090149466463503_2379542195205486324_n.jpg': 'Moment and Environment',
  '471981155_1097331028719363_3259156384597991970_n.jpg': 'Moment and Environment',
  '486127538_1090073346471115_8696882235448676630_n.jpg': 'Moment and Environment',
  '485990190_1089299349881848_6911688042675953519_n.jpg': 'Food Image',
  '486083977_1089798209831962_4533165904953660950_n.jpg': 'Food Image',
  '486372678_1090073169804466_2207658611095808615_n.jpg': 'Food Image',
  '473667805_1108726087579857_2304248234730839079_n.jpg': 'Photos and Reviews',
  '486127543_1090073303137786_10298670421958227_n.jpg': 'Photos and Reviews',
};

function resolveCategoryFromPath(filePath, fileName) {
  const normalized = filePath.toLowerCase().replace(/[_-]+/g, ' ');
  if (normalized.includes('/food image/') || normalized.includes('/food/')) {
    return 'Food Image';
  }
  if (
    normalized.includes('/photos and reviews/') ||
    normalized.includes('/reviews/') ||
    normalized.includes('/review/')
  ) {
    return 'Photos and Reviews';
  }
  if (
    normalized.includes('/moment and environment/') ||
    normalized.includes('/environment/') ||
    normalized.includes('/enviroment/')
  ) {
    return 'Moment and Environment';
  }
  if (ROOT_FILE_CATEGORY_MAP[fileName]) {
    return ROOT_FILE_CATEGORY_MAP[fileName];
  }
  return 'Moment and Environment';
}

const galleryModules = import.meta.glob(
  '../../gallery img/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const seenFiles = new Set();

export const GALLERY_ITEMS = Object.entries(galleryModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .reduce((acc, [filePath, imageUrl], index) => {
    const fileName = filePath.split('/').pop() || `photo-${index + 1}`;
    if (seenFiles.has(fileName)) return acc;
    seenFiles.add(fileName);

    const category = resolveCategoryFromPath(filePath, fileName);
    const title = fileName
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .trim();

    acc.push({
      id: `gal-${index + 1}`,
      title: `La Letizia Café — ${title}`,
      category,
      imageUrl,
    });
    return acc;
  }, []);
