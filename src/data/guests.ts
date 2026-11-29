export type GuestProfile = {
  id: string;
  name: string;
  /** Name as printed on documents, e.g. "Ms HERDIS MATHIESEN". */
  displayName: string;
  initials: string;
  guestType: 'Adult' | 'Child';
  profileNo: string;
  gender: string;
  dob: string;
  email: string;
  phone: string;
  address: string;
  idType: string;
  idNumber: string;
  idExpiry: string;
  nationality: string;
  /** ID / face photos already captured for this guest. */
  photos: string[];
  idCardUrl?: string;
};

const PORTRAIT_A = "/d4eea7fd-c9a6-4422-8d55-92147a292640.jpg";
const PORTRAIT_B = "/1b89a63c-7f7c-4bf6-8a16-fba20ca531d2.jpg";
const ID_CARD = "/7884d857-3955-4bcf-8b33-c1bc3cb9ecef.jpg";

const overrides: Record<string, Partial<GuestProfile>> = {
  'tri minh': {
    displayName: 'Mr TRI MINH',
    gender: 'Male',
    dob: '14/08/1979',
    email: 'tri.minh@smile.vn',
    phone: '+84 903 118 244',
    address: '12 Nguyen Hue, District 1, Ho Chi Minh City',
    idType: 'PT',
    idNumber: '67No3912458',
    idExpiry: '22/11/2029',
    nationality: 'RUS',
    profileNo: '#30148',
    photos: [PORTRAIT_A],
    idCardUrl: ID_CARD
  },
  'LÊ MINH TRÍ': {
    displayName: 'Mr LÊ MINH TRÍ',
    gender: 'Male',
    dob: '02/05/1996',
    email: 'leminhtri@smile.vn',
    phone: '+84 918 470 552',
    address: '88 Le Loi, Hai Chau, Da Nang',
    idType: 'ID',
    idNumber: '080096000795',
    idExpiry: '02/05/2036',
    nationality: 'VNM',
    profileNo: '#30149',
    photos: [PORTRAIT_B],
    idCardUrl: ID_CARD
  },
  'MATHIESEN, HERDIS': {
    displayName: 'Ms HERDIS MATHIESEN',
    gender: 'Female',
    dob: '27/01/1956',
    email: 'herdis_mathiesen@yahoo.dk',
    phone: '—',
    address: '—',
    idType: 'PT',
    idNumber: '202307867',
    idExpiry: '07/03/2026',
    nationality: 'DNK',
    profileNo: '#30151',
    photos: []
  },
  'MATHIESEN, POUL ERIK': {
    displayName: 'Mr POUL ERIK MATHIESEN',
    gender: 'Male',
    dob: '11/09/1953',
    email: 'poulerik.m@yahoo.dk',
    phone: '+45 20 44 18 90',
    address: 'Sonderparken 14, Odense, Denmark',
    idType: 'PT',
    idNumber: '202307868',
    idExpiry: '07/03/2026',
    nationality: 'DNK',
    profileNo: '#30152',
    photos: [PORTRAIT_A],
    idCardUrl: ID_CARD
  },
  'HANSEN, KIRSTEN': {
    displayName: 'Ms KIRSTEN HANSEN',
    gender: 'Female',
    dob: '03/03/1961',
    email: 'kirsten.hansen@exotissimo.dk',
    phone: '+45 30 71 22 09',
    address: 'Vestergade 8, Aarhus, Denmark',
    idType: 'PT',
    idNumber: '118904221',
    idExpiry: '19/06/2030',
    nationality: 'DNK',
    profileNo: '#30184',
    photos: []
  },
  'NGUYEN, THU HA': {
    displayName: 'Ms NGUYEN THU HA',
    gender: 'Female',
    dob: '19/12/1990',
    email: 'thuha.nguyen@destinationasia.com',
    phone: '+84 977 210 348',
    address: '54 Tran Phu, Nha Trang',
    idType: 'ID',
    idNumber: '001190044821',
    idExpiry: '19/12/2035',
    nationality: 'VNM',
    profileNo: '#30211',
    photos: [PORTRAIT_B],
    idCardUrl: ID_CARD
  },
  'PHAM, QUOC ANH': {
    displayName: 'Mr PHAM QUOC ANH',
    gender: 'Male',
    dob: '08/07/1988',
    email: 'quocanh@smile.vn',
    phone: '+84 902 664 117',
    address: '17 Ly Thuong Kiet, Hanoi',
    idType: 'ID',
    idNumber: '079204118822',
    idExpiry: '08/07/2033',
    nationality: 'VNM',
    profileNo: '#30215',
    photos: [PORTRAIT_A]
  }
};

function hashOf(value: string) {
  return value.split('').reduce((total, char) => total + char.charCodeAt(0), 0);
}

function initialsOf(name: string) {
  return name.
  split(/[\s,]+/).
  filter(Boolean).
  slice(0, 2).
  map((part) => part[0]?.toUpperCase() ?? '').
  join('');
}

function slugOf(name: string) {
  return name.
  toLowerCase().
  normalize('NFD').
  replace(/[\u0300-\u036f]/g, '').
  replace(/[^a-z]+/g, '.').
  replace(/^\.|\.$/g, '');
}

/** Sample guest profile for a name, enriched with hand-written data where available. */
export function guestProfileFor(name: string, nationality = '-'): GuestProfile {
  const hash = hashOf(name);
  const override = overrides[name] ?? {};
  const isChild = /child|infant/i.test(name);

  const base: GuestProfile = {
    id: slugOf(name) || `guest-${hash}`,
    name,
    displayName: `Mr ${name.replace(/,\s*/g, ' ').toUpperCase()}`,
    initials: initialsOf(name),
    guestType: isChild ? 'Child' : 'Adult',
    profileNo: `#${30000 + hash % 900}`,
    gender: 'Male',
    dob: `${String(hash % 27 + 1).padStart(2, '0')}/${String(hash % 12 + 1).padStart(2, '0')}/19${60 + hash % 35}`,
    email: `${slugOf(name) || 'guest'}@guestmail.com`,
    phone: '—',
    address: '—',
    idType: 'PT',
    idNumber: String(100000000 + hash * 7919 % 899999999),
    idExpiry: '07/03/2030',
    nationality: nationality === '-' ? 'VNM' : nationality,
    photos: []
  };

  return { ...base, ...override };
}