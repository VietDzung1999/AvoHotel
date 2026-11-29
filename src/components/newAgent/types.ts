import type { AccountType, Booker, TravelAgent } from '../../data/travelAgents';

export type ContactRow = {
  id: string;
  name: string;
  position: string;
  mail: string;
  mobile: string;
  tel: string;
  notes: string;
};

export type RateRow = {
  id: string;
  from: string;
  to: string;
  rate: string;
  notes: string;
};

export type CommissionRow = {
  id: string;
  salesPerson: string;
  room: string;
  fb: string;
  other: string;
};

export type AgentFormState = {
  clientFolio: string;
  masterAcc: string;
  external: string;
  attention: string;
  clientName: string;
  invoiceName: string;
  contact: string;
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
  country: string;
  vatCode: string;
  tel1: string;
  tel2: string;
  fax: string;
  email: string;
  web: string;
  bankName: string;
  bankNumber: string;
  swiftCode: string;
  notes: string;
  contacts: ContactRow[];
  accountTypes: AccountType[];
  classCode: string;
  dontPrintRate: boolean;
  rates: RateRow[];
  commissions: CommissionRow[];
  marketSegment: string;
  subSegment: string;
  marketBusiness: string;
  marketChannel: string;
  promotionCode: string;
  promotionGift: string;
  bookingSource: string;
  bookers: Booker[];
};

export const emptyForm = (clientFolio: string): AgentFormState => ({
  clientFolio,
  masterAcc: '',
  external: '',
  attention: '',
  clientName: '',
  invoiceName: '',
  contact: '',
  addressLine1: '',
  addressLine2: '',
  postalCode: '',
  country: '',
  vatCode: '',
  tel1: '',
  tel2: '',
  fax: '',
  email: '',
  web: '',
  bankName: '',
  bankNumber: '',
  swiftCode: '',
  notes: '',
  contacts: [],
  accountTypes: ['TA'],
  classCode: '',
  dontPrintRate: false,
  rates: [],
  commissions: [],
  marketSegment: '',
  subSegment: '',
  marketBusiness: '',
  marketChannel: '',
  promotionCode: '',
  promotionGift: '',
  bookingSource: '',
  bookers: []
});

export const agentToForm = (agent: TravelAgent): AgentFormState => {
  const [tel1 = '', tel2 = ''] = agent.tel.split('/').map((value) => value.trim());
  return {
    ...emptyForm(agent.code),
    clientName: agent.name,
    invoiceName: agent.invoiceName,
    contact: agent.contact ?? '',
    addressLine1: agent.address,
    postalCode: agent.postalCode ?? '',
    country: agent.country ?? '',
    vatCode: agent.vatCode,
    tel1,
    tel2,
    fax: agent.fax ?? '',
    email: agent.emails.join(', '),
    accountTypes: agent.accountTypes && agent.accountTypes.length > 0 ? [...agent.accountTypes] : ['TA'],
    classCode: agent.taClass ?? '',
    commissions: agent.salesPerson ?
    [
    {
      id: 'commission-initial',
      salesPerson: agent.salesPerson,
      room: agent.commission ?? '',
      fb: '',
      other: ''
    }] :

    [],
    bookers: agent.bookers ? [...agent.bookers] : []
  };
};

export const COUNTRIES = [
'Vietnam',
'Thailand',
'Japan',
'Korea',
'Singapore',
'Australia',
'France',
'Switzerland',
'United States'];


export const MARKET_SEGMENTS = ['Leisure', 'Corporate', 'MICE', 'Government', 'Long Stay'];
export const SUB_SEGMENTS = ['FIT', 'GIT', 'Wholesale', 'Online'];
export const MARKET_BUSINESSES = ['Domestic', 'Inbound', 'Outbound'];
export const MARKET_CHANNELS = ['Direct', 'OTA', 'GDS', 'Agent', 'Corporate Portal'];
export const BOOKING_SOURCES = ['Email', 'Phone', 'Website', 'Extranet', 'Walk-in'];