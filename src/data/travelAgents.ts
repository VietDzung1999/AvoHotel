export type AccountType = 'TA' | 'Company' | 'AR' | 'AP';

export type Booker = {
  id: string;
  accountId: string;
  name: string;
  email: string;
  tel: string;
  fax: string;
};

export type TravelAgent = {
  code: string;
  name: string;
  address: string;
  postalCode?: string;
  vatCode: string;
  invoiceName: string;
  emails: string[];
  tel: string;
  fax?: string;
  contact?: string;
  country?: string;
  commission?: string;
  status: 'active' | 'inactive';
  salesPerson?: string;
  taClass?: string;
  accountTypes?: AccountType[];
  bookers?: Booker[];
};

export const SALES_PERSONS = ['Ms. Kim Anh', 'Mr. Duc Long', 'Ms. Phuong Vy', 'Mr. Quang Huy'];

export const TA_CLASSES = ['Class A', 'Class B', 'Class C', 'VIP'];

export const ACCOUNT_TYPES: AccountType[] = ['TA', 'Company', 'AR', 'AP'];

/** Rate codes configured at system level. */
export const RATE_CODES = [
'BAR — Best Available Rate',
'BAR-FLEX — Flexible Rate',
'BAR-NRF — Non Refundable',
'TA-NET10 — TA Net 10%',
'TA-NET15 — TA Net 15%',
'TA-COM — TA Commissionable',
'CORP-STD — Corporate Standard',
'CORP-LT — Corporate Long Stay',
'GOV — Government Rate',
'GRP-SERIES — Group Series',
'PKG-BB — Package Bed & Breakfast',
'PKG-HB — Package Half Board',
'PROMO-EB — Early Bird Promotion',
'PROMO-LM — Last Minute Promotion',
'WHS-STD — Wholesale Standard'];


const accountTypeSets: AccountType[][] = [
['TA', 'AR'],
['Company', 'AP'],
['TA', 'Company', 'AR'],
['TA'],
['Company', 'AR', 'AP']];


const rawAgents: TravelAgent[] = [
{
  code: '960',
  name: 'VIET TOURS',
  address: '104 Nguyen Cong Tru St., Ward Nguyen Thai Binh, District 1, Ho Chi Minh City',
  vatCode: 'XXXX',
  invoiceName: '104 Nguyen Cong Tru St., Ward Nguyen Thai Binh, District 1',
  emails: [],
  tel: '38 218 218',
  fax: '38 218 219',
  contact: 'Ms. Lan Anh',
  country: 'Vietnam',
  commission: '10%',
  status: 'active'
},
{
  code: '961',
  name: 'NETAFIM (THAILAND)',
  address: '',
  vatCode: '',
  invoiceName: 'NETAFIM (THAILAND) CO., LTD',
  emails: ['supharot@netafim.co.th', 'gal.yarden@netafim.co.th'],
  tel: '+ 66 2 308 0100',
  contact: 'Mr. Gal Yarden',
  country: 'Thailand',
  commission: '8%',
  status: 'active'
},
{
  code: '962',
  name: '2J VINA',
  address: '',
  vatCode: 'TBA',
  invoiceName: '2J VINA LTD.,',
  emails: ['chau@2jcorp.com'],
  tel: '(84 61) 3726 704',
  contact: 'Ms. Chau',
  country: 'Vietnam',
  commission: '5%',
  status: 'active'
},
{
  code: '963',
  name: 'SENSES JOURNEYS',
  address: '53/55C Chu Van An, Phuong 12, Quan Binh Thanh, Ho Chi Minh City',
  vatCode: '0311788270',
  invoiceName: 'Cong ty TNHH Senses Journeys',
  emails: [],
  tel: '0918 075 803',
  contact: 'Mr. Duy',
  country: 'Vietnam',
  commission: '12%',
  status: 'active'
},
{
  code: '964',
  name: 'THREELAND TRAVEL',
  address: '125 HONG HA, PHUONG PHUC XA, QUAN BA DINH, HA NOI',
  vatCode: '0101335154',
  invoiceName: 'CONG TY TNHH DU LICH VA THUONG MAI THREELAND',
  emails: [],
  tel: '',
  contact: 'Ms. Hoa',
  country: 'Vietnam',
  commission: '10%',
  status: 'inactive'
},
{
  code: '966',
  name: 'NIPPON STEEL & SUMIKIN',
  address: '8th Floor Sun Red River Bldg., 23 Phan Chu Trinh, Hoan Kiem, Ha Noi',
  vatCode: '',
  invoiceName: 'VPDD NIPPON STEEL & SUMIKIN METAL PRODUCTS CO., LTD',
  emails: ['huyen@nsmp.com.vn'],
  tel: '04 39440 511',
  contact: 'Ms. Huyen',
  country: 'Japan',
  commission: '0%',
  status: 'active'
},
{
  code: '967',
  name: 'BIA CARLSBERG VIET NAM TAI HA NOI',
  address: 'SO 167 MINH KHAI, PHUONG MINH KHAI, QUAN HAI BA TRUNG, HA NOI',
  vatCode: '0102314245 - 001',
  invoiceName: 'CN CONG TY TNHH THUONG MAI CARLSBERG VIET NAM',
  emails: ['tram.tm.nguyen@carlsberg.asia'],
  tel: '+84 (8) 3824 8512',
  contact: 'Ms. Tram Nguyen',
  country: 'Vietnam',
  commission: '0%',
  status: 'active'
},
{
  code: '968',
  name: 'HUNG VUONG TRAVEL',
  address: 'SO 48 NGO 124 AU CO, PHUONG TU LIEN, QUAN TAY HO, HA NOI',
  vatCode: '0101972403',
  invoiceName: 'CONG TY TNHH DICH VU DU LICH VUA HUNG',
  emails: [],
  tel: '4 3719 2923',
  contact: 'Mr. Hung',
  country: 'Vietnam',
  commission: '7%',
  status: 'active'
},
{
  code: '969',
  name: 'ASIA PACIFIC TRAVEL',
  address: '87 Hoang Van Thai, Thanh Xuan, Ha Noi',
  vatCode: '0101456789',
  invoiceName: 'CONG TY CO PHAN DU LICH CHAU A THAI BINH DUONG',
  emails: ['sales@asiapacifictravel.vn'],
  tel: '024 3771 8542',
  fax: '024 3771 8543',
  contact: 'Ms. Ngoc',
  country: 'Vietnam',
  commission: '11%',
  status: 'active'
},
{
  code: '970',
  name: 'EXOTISSIMO TRAVEL',
  address: '64 Truong Dinh, District 3, Ho Chi Minh City',
  vatCode: '0300123456',
  invoiceName: 'EXOTISSIMO TRAVEL VIETNAM CO., LTD',
  emails: ['reservations@exotissimo.com'],
  tel: '028 3995 9898',
  contact: 'Mr. Pierre',
  country: 'France',
  commission: '15%',
  status: 'active'
},
{
  code: '971',
  name: 'SAIGON TOURIST',
  address: '45 Le Thanh Ton, District 1, Ho Chi Minh City',
  vatCode: '0300625210',
  invoiceName: 'TONG CONG TY DU LICH SAI GON',
  emails: ['booking@saigontourist.net'],
  tel: '028 3827 9279',
  fax: '028 3827 9280',
  contact: 'Ms. Thao',
  country: 'Vietnam',
  commission: '9%',
  status: 'active'
},
{
  code: '972',
  name: 'HANOI RED TOURS',
  address: '15 Hang Bac, Hoan Kiem, Ha Noi',
  vatCode: '0102887766',
  invoiceName: 'CONG TY TNHH HANOI RED TOURS',
  emails: ['info@hanoiredtours.com'],
  tel: '024 3926 2222',
  contact: 'Mr. Tuan',
  country: 'Vietnam',
  commission: '10%',
  status: 'inactive'
},
{
  code: '973',
  name: 'JTB VIETNAM',
  address: '12th Floor, Vincom Center, 72 Le Thanh Ton, District 1, HCMC',
  vatCode: '0304556677',
  invoiceName: 'JTB VIETNAM CO., LTD',
  emails: ['hcmc@jtb.com.vn', 'hanoi@jtb.com.vn'],
  tel: '028 3823 4567',
  contact: 'Mr. Sato',
  country: 'Japan',
  commission: '13%',
  status: 'active'
},
{
  code: '974',
  name: 'HG TRAVEL',
  address: '5 Nguyen Truong To, Ba Dinh, Ha Noi',
  vatCode: '0100998877',
  invoiceName: 'CONG TY TNHH HG TRAVEL',
  emails: ['ops@hgtravel.com'],
  tel: '024 3716 3888',
  fax: '024 3716 3889',
  contact: 'Ms. Mai',
  country: 'Vietnam',
  commission: '12%',
  status: 'active'
},
{
  code: '975',
  name: 'DIETHELM TRAVEL',
  address: '20 Phan Boi Chau, Hoan Kiem, Ha Noi',
  vatCode: '0101443322',
  invoiceName: 'DIETHELM TRAVEL VIETNAM CO., LTD',
  emails: ['vietnam@diethelmtravel.com'],
  tel: '024 3828 9999',
  contact: 'Mr. Anders',
  country: 'Switzerland',
  commission: '14%',
  status: 'active'
},
{
  code: '976',
  name: 'BUFFALO TOURS',
  address: '70-72 Ba Trieu, Hoan Kiem, Ha Noi',
  vatCode: '0100776655',
  invoiceName: 'CONG TY TNHH DU LICH TRAU',
  emails: ['sales@buffalotours.com'],
  tel: '024 3828 0702',
  contact: 'Ms. Linh',
  country: 'Vietnam',
  commission: '10%',
  status: 'active'
},
{
  code: '977',
  name: 'TRAILS OF INDOCHINA',
  address: '12A Nguyen Thi Minh Khai, District 1, Ho Chi Minh City',
  vatCode: '0302334455',
  invoiceName: 'TRAILS OF INDOCHINA CO., LTD',
  emails: ['res@trailsofindochina.com'],
  tel: '028 3844 1005',
  contact: 'Mr. Hai',
  country: 'Vietnam',
  commission: '13%',
  status: 'inactive'
},
{
  code: '978',
  name: 'EASIA TRAVEL',
  address: '135 Nguyen Thai Hoc, Ba Dinh, Ha Noi',
  vatCode: '0101667788',
  invoiceName: 'EASIA TRAVEL VIETNAM',
  emails: ['contact@easia-travel.com'],
  tel: '024 3747 3388',
  fax: '024 3747 3389',
  contact: 'Ms. Trang',
  country: 'Vietnam',
  commission: '11%',
  status: 'active'
},
{
  code: '979',
  name: 'ANZ TRAVEL GROUP',
  address: 'Level 8, 200 George St, Sydney NSW',
  vatCode: '',
  invoiceName: 'ANZ TRAVEL GROUP PTY LTD',
  emails: ['bookings@anztravel.com.au'],
  tel: '+61 2 9250 1122',
  contact: 'Mr. Daniel',
  country: 'Australia',
  commission: '8%',
  status: 'active'
},
{
  code: '980',
  name: 'KOREA SKY TOUR',
  address: '15F Gangnam Finance Center, Seoul',
  vatCode: '',
  invoiceName: 'KOREA SKY TOUR CO., LTD',
  emails: ['sky@koreaskytour.kr'],
  tel: '+82 2 3455 8080',
  contact: 'Ms. Ji-Woo',
  country: 'Korea',
  commission: '9%',
  status: 'active'
},
{
  code: '981',
  name: 'MEKONG DISCOVERY',
  address: '88 Vo Van Kiet, District 1, Ho Chi Minh City',
  vatCode: '0305112233',
  invoiceName: 'CONG TY TNHH KHAM PHA MEKONG',
  emails: ['hello@mekongdiscovery.vn'],
  tel: '028 3920 4477',
  contact: 'Mr. Phuc',
  country: 'Vietnam',
  commission: '10%',
  status: 'active'
},
{
  code: '982',
  name: 'LUXURY ESCAPES ASIA',
  address: '9 Raffles Place, Singapore',
  vatCode: '',
  invoiceName: 'LUXURY ESCAPES ASIA PTE LTD',
  emails: ['asia@luxuryescapes.com'],
  tel: '+65 6220 1188',
  contact: 'Ms. Serena',
  country: 'Singapore',
  commission: '16%',
  status: 'active'
},
{
  code: '983',
  name: 'DANANG HERITAGE TOURS',
  address: '210 Bach Dang, Hai Chau, Da Nang',
  vatCode: '0401556677',
  invoiceName: 'CONG TY TNHH DU LICH DI SAN DA NANG',
  emails: [],
  tel: '0236 3888 222',
  contact: 'Mr. Khanh',
  country: 'Vietnam',
  commission: '7%',
  status: 'inactive'
},
{
  code: '984',
  name: 'HUE ROYAL TRAVEL',
  address: '3 Le Loi, Hue City',
  vatCode: '0330112244',
  invoiceName: 'CONG TY TNHH DU LICH HOANG GIA HUE',
  emails: ['royal@huetravel.vn'],
  tel: '0234 3822 555',
  contact: 'Ms. Nhung',
  country: 'Vietnam',
  commission: '8%',
  status: 'active'
},
{
  code: '985',
  name: 'PHU QUOC BLUE SEA',
  address: 'Duong Bao Hamlet, Duong To, Phu Quoc',
  vatCode: '1701998866',
  invoiceName: 'CONG TY TNHH BIEN XANH PHU QUOC',
  emails: ['sales@pqbluesea.vn'],
  tel: '0297 3993 111',
  contact: 'Mr. Dat',
  country: 'Vietnam',
  commission: '10%',
  status: 'active'
}];


const bookerNames = [
'KLUFTS J',
'LORILLOU J',
'MUNSCHY R',
'KLUFTS D',
'MUNSCHY S',
'TORD A',
'PASCAL VINET',
'VOJVODOVA KAROLINA',
'FRENCH MARGARET',
'NICHOLSON LESLEY',
'RICHESS JOSE',
'PINTOGORDEU OSCAR'];


function buildBookers(agentCode: string, index: number): Booker[] {
  const count = 5 + index % 6;
  return Array.from({ length: count }, (_, rowIndex) => {
    const name = bookerNames[(index + rowIndex) % bookerNames.length];
    const slug = name.toLowerCase().replace(/[^a-z]+/g, '.');
    return {
      id: `${agentCode}-booker-${rowIndex}`,
      accountId: String(46400 + index * 37 + rowIndex * 3),
      name,
      email: rowIndex % 3 === 0 ? `${slug}@booker.com` : '',
      tel: rowIndex % 2 === 0 ? `+84 28 39${(1000 + rowIndex * 137) % 9999}` : '',
      fax: rowIndex % 4 === 0 ? `+84 28 38${(2000 + rowIndex * 211) % 9999}` : ''
    };
  });
}

export const travelAgents: TravelAgent[] = rawAgents.map((agent, index) => ({
  ...agent,
  postalCode: agent.postalCode ?? (agent.address ? String(70000 + index * 13) : ''),
  salesPerson: SALES_PERSONS[index % SALES_PERSONS.length],
  taClass: TA_CLASSES[index % TA_CLASSES.length],
  accountTypes: accountTypeSets[index % accountTypeSets.length],
  bookers: buildBookers(agent.code, index)
}));

export const TOTAL_RESULTS = 2489;