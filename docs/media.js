export function songCover(id) {
  return 'media/covers/' + id + '.webp';
}

export function previewUrl(recording) {
  const url = new URL(recording);
  if (url.origin !== 'https://open.spotify.com' || !/^\/track\/[A-Za-z0-9]{22}$/.test(url.pathname)) {
    throw Error('This track does not have a supported Spotify embed.');
  }
  return url.origin + '/embed' + url.pathname;
}

export const playerPhotos = {
  pulse: {
    image: 'media/players/audun.webp',
    alt: 'Audun Laading playing bass with Her’s at Way Back When Festival in 2017',
    by: 'Alexander Kellner',
    source: 'https://commons.wikimedia.org/wiki/File:Her%27s_-_Way_Back_When_Festival_2017_-_Alexander_Kellner_-_3.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    cropped: true
  },
  touch: {
    image: 'media/players/jessy.webp',
    alt: 'Jessy Caron playing bass with Men I Trust at the Roxy in 2019',
    by: 'Justin Higuchi',
    source: 'https://commons.wikimedia.org/wiki/File:Men_I_Trust_02_28_2019_-8_(47207891892).jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  },
  roots: {
    image: 'media/players/mac.webp',
    alt: 'Mac DeMarco performing in Brooklyn in 2019',
    by: 'Raph_PH',
    source: 'https://commons.wikimedia.org/wiki/File:Mac_Demarco_Brooklyn311219-37_(49411216567)_(cropped).jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  },
  pocket: {
    image: 'media/players/peter.webp',
    alt: 'Peter Wilton performing with Peach Pit at the Anthem in 2025',
    by: 'Pbritti',
    source: 'https://commons.wikimedia.org/wiki/File:Peach_Pit,_June_2025.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    cropped: true
  },
  intervals: {
    image: 'media/players/laura.webp',
    alt: 'Laura Lee Ochoa playing bass with Khruangbin at Haldern Pop Festival in 2019',
    by: 'Alexander Kellner',
    source: 'https://commons.wikimedia.org/wiki/File:Khruangbin_am_Haldern_Pop_Festival_2019_-_12_-_Foto_Alexander_Kellner.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    cropped: true
  },
  ear: {
    image: 'media/players/crumb.webp',
    alt: 'Crumb photographed in 2018, including bassist Jesse Brotter',
    by: 'Kevin Allen via Jesse Brotter',
    source: 'https://commons.wikimedia.org/wiki/File:Crumb_Pic_2018.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    context: 'Band photo'
  },
  switch: {
    image: 'media/players/alex.webp',
    alt: 'Alex Bleeker playing bass with Real Estate at Piknik i Parken in 2017',
    by: 'Tore Sætre',
    source: 'https://commons.wikimedia.org/wiki/File:Alex_Bleeker_Piknik_i_Parken_2017_(174045).jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  band: {
    image: 'media/players/alvvays.webp',
    alt: 'Alvvays, including bassist Brian Murphy, performing at Sasquatch in 2015',
    by: 'David Lee',
    source: 'https://commons.wikimedia.org/wiki/File:Alvvays_-_Sasquatch_2015.jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    context: 'Band photo'
  }
};
