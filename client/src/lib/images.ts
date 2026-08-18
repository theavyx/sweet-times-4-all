// Sweet Times 4 All — local production image paths.
// Assets live in client/public/images/** and are served from the site root.
// Migrated off external CDN hosting; no third-party dependency.

export const images = {
  // Package flyers
  packages: {
    cincoDeMayo: `/images/packages/IMG_1864.PNG` /* MISSING ORIGINAL — supply IMG_1864.PNG */,
    mothersDayBrunch: `/images/packages/IMG_1865.PNG`,
    iLoveUMommy: `/images/packages/IMG_1866.PNG`,
    graduationPkg1: `/images/packages/IMG_1867.PNG`,
    graduationPkg2: `/images/packages/IMG_1868.PNG`,
    shineAndTwist: `/images/packages/IMG_1869.PNG`,
    sweetCelebration: `/images/packages/IMG_1870.PNG`,
    birthdayFun: `/images/packages/IMG_1871.PNG`,
    characterCelebration: `/images/packages/IMG_1872.PNG`,
  },

  // Service pricing flyers
  services: {
    cottonCandyArt: `/images/services/IMG_1873.PNG` /* MISSING ORIGINAL — supply IMG_1873.PNG */,
    facePainting: `/images/services/IMG_1874.PNG`,
    waterproofFacePainting: `/images/services/IMG_1875.PNG`,
    glitterBar: `/images/services/IMG_1876.PNG`,
    airbrush: `/images/services/IMG_1877.PNG`,
    balloonTwisting: `/images/services/IMG_1886.PNG`,
    balloonALaCart: `/images/services/IMG_1887.PNG`,
    balloonFavors: `/images/services/IMG_1888.PNG`,
  },

  // Gallery collages
  gallery: {
    facePainting1: `/images/gallery/IMG_1878.PNG`,
    facePainting2: `/images/gallery/IMG_1879.PNG`,
    facePainting3: `/images/gallery/IMG_1880.PNG`,
    facePainting4: `/images/gallery/IMG_1881.PNG`,
    facePainting5: `/images/gallery/IMG_1882.PNG`,
    facePainting6: `/images/gallery/IMG_1883.PNG`,
    glitterBar1: `/images/gallery/IMG_1884.PNG`,
    glitterBar2: `/images/gallery/IMG_1885.PNG`,
    foodSnacks1: `/images/gallery/IMG_1924.PNG`,
    foodSnacks2: `/images/gallery/IMG_1925.PNG`,
    easter1: `/images/gallery/IMG_1927.PNG`,
    santa1: `/images/gallery/IMG_1929.PNG`,
    santa2: `/images/gallery/IMG_1930.PNG`,
    santa3: `/images/gallery/IMG_1931.PNG`,
  },

  // Add-ons
  addons: {
    djKaraoke: `/images/addons/IMG_1953.PNG`,
    deluxeAddons: `/images/addons/IMG_1952.PNG`,
    characterRentals: `/images/addons/IMG_1950.PNG`,
    characterRentals2: `/images/addons/IMG_1951.PNG`,
  },

  // Budget / rentals
  budget: {
    partyOnBudget: `/images/budget/IMG_1933.PNG`,
    facePaintingBudget: `/images/budget/IMG_1934.PNG`,
    balloonBudget: `/images/budget/IMG_1935.PNG`,
    comboBudget: `/images/budget/IMG_1936.PNG`,
    popcornRental: `/images/budget/IMG_1945.PNG`,
    cottonCandyRental: `/images/budget/IMG_1946.PNG`,
    snowConeRental: `/images/budget/IMG_1947.PNG`,
    margaritaMachine: `/images/budget/IMG_1948.PNG`,
    characterRentalPricing: `/images/budget/IMG_1949.PNG`,
  },

  // Food menus
  food: {
    snowTime: `/images/food/IMG_1914.PNG`,
    snowFlavors: `/images/food/IMG_1915.PNG`,
    sundayBar: `/images/food/IMG_1916.PNG`,
    churros: `/images/food/IMG_1917.PNG`,
    snackBar: `/images/food/IMG_1918.PNG`,
    nachoBar: `/images/food/IMG_1919.PNG`,
    tacosBrunch: `/images/food/IMG_1920.PNG`,
    tacosToGo: `/images/food/IMG_1921.PNG`,
    miniPancakes: `/images/food/IMG_1922.PNG`,
    aguasFrescas: `/images/food/IMG_1923.PNG`,
  },

  // Characters
  characters: {
    easterBunny: `/images/characters/IMG_1926.PNG`,
    santaVisit: `/images/characters/IMG_1928.PNG`,
  },

  // Menus
  menus: {
    facePaintingMenu1: `/images/menus/IMG_1939.PNG`,
    facePaintingMenu2: `/images/menus/IMG_1940.PNG`,
    balloonMenu1: `/images/menus/IMG_1941.PNG`,
    balloonMenu2: `/images/menus/IMG_1942.PNG`,
    comboMenu1: `/images/menus/IMG_1943.PNG`,
    comboMenu2: `/images/menus/IMG_1944.PNG`,
  },

  // Additional
  misc: {
    instagram: `/images/misc/IMG_1932.PNG`,
    airbrushService: `/images/misc/IMG_1889.PNG`,
    glitterService2: `/images/gallery/IMG_1890.PNG`,
    glitterService3: `/images/gallery/IMG_1891.PNG`,
    cottonCandyService: `/images/misc/IMG_1892.PNG`,
    photoBoothService: `/images/misc/IMG_1893.PNG`,
    photoBoothService2: `/images/gallery/IMG_1894.PNG`,
    photoBoothService3: `/images/gallery/IMG_1895.PNG`,
    photoBoothService4: `/images/misc/IMG_1896.PNG`,
    photoBoothService5: `/images/misc/IMG_1897.PNG`,
    photoBoothService6: `/images/misc/IMG_1898.PNG`,
    photoBoothService7: `/images/misc/IMG_1899.PNG`,
    photoBoothService8: `/images/misc/IMG_1900.PNG`,
    photoBoothService9: `/images/gallery/IMG_1901.PNG`,
    photoBoothService10: `/images/misc/IMG_1902.PNG`,
    photoBoothService11: `/images/misc/IMG_1903.PNG`,
    photoBoothService12: `/images/misc/IMG_1904.PNG`,
    photoBoothService13: `/images/misc/IMG_1905.PNG`,
    photoBoothService14: `/images/misc/IMG_1906.PNG`,
    photoBoothService15: `/images/misc/IMG_1907.PNG`,
    photoBoothService16: `/images/misc/IMG_1908.PNG`,
    photoBoothService17: `/images/misc/IMG_1909.PNG`,
    photoBoothService18: `/images/misc/IMG_1910.PNG`,
    photoBoothService19: `/images/misc/IMG_1911.PNG`,
    photoBoothService20: `/images/misc/IMG_1912.PNG`,
    photoBoothService21: `/images/misc/IMG_1913.PNG`,
  },
};

// Hero slideshow images — best action shots
export const heroSlides = [
  images.gallery.facePainting1,
  images.gallery.facePainting4,
  images.gallery.glitterBar1,
  images.gallery.glitterBar2,
  images.gallery.foodSnacks2,
];

// Gallery images for the photo wall
export const galleryImages = [
  images.gallery.facePainting1,
  images.gallery.facePainting2,
  images.gallery.facePainting3,
  images.gallery.facePainting4,
  images.gallery.facePainting5,
  images.gallery.facePainting6,
  images.gallery.glitterBar1,
  images.gallery.glitterBar2,
  images.gallery.foodSnacks1,
  images.gallery.foodSnacks2,
  images.gallery.santa1,
  images.gallery.santa2,
  images.gallery.santa3,
  images.gallery.easter1,
];
