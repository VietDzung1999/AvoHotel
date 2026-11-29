export type HousekeepingStatus = 'OCI' | 'OC' | 'VC' | 'VD' | 'OD';

export type HousekeepingRoom = {
  number: string;
  type: string;
  sys: string;
  status: string;
  lastDept: string;
  nextArr: string;
  hkStatus: HousekeepingStatus;
  tag?: string;
};

export const housekeepingRooms: HousekeepingRoom[] = [
{
  number: '1001',
  type: 'Premier Riverview T',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '24/07/2026',
  nextArr: '10/03/2016',
  hkStatus: 'OCI',
  tag: 'TK Dao'
},
{
  number: '1002',
  type: 'Deluxe Twin',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '08/03/2016',
  nextArr: '08/03/2016',
  hkStatus: 'OCI'
},
{
  number: '1003',
  type: 'Premier Riverview T',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '04/07/2026',
  nextArr: '08/03/2016',
  hkStatus: 'OC',
  tag: 'smile'
},
{
  number: '1004',
  type: 'Deluxe Double',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '25/07/2026',
  nextArr: '09/07/2025',
  hkStatus: 'OCI'
},
{
  number: '1005',
  type: 'Premier Riverview D',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '25/07/2026',
  nextArr: '05/06/2026',
  hkStatus: 'OC'
},
{
  number: '1006',
  type: 'Deluxe Double',
  sys: 'O',
  status: 'Arrived',
  lastDept: '12/06/2026',
  nextArr: '-',
  hkStatus: 'OCI'
},
{
  number: '1007',
  type: 'Premier Riverview D',
  sys: 'O',
  status: 'Arrived',
  lastDept: '04/07/2026',
  nextArr: '08/03/2016',
  hkStatus: 'OCI'
},
{
  number: '1008',
  type: 'Deluxe Double',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '08/03/2016',
  nextArr: '08/03/2016',
  hkStatus: 'OCI'
},
{
  number: '1009',
  type: 'Deluxe Twin',
  sys: 'O',
  status: 'Departed',
  lastDept: '07/03/2016',
  nextArr: '11/03/2016',
  hkStatus: 'VD'
},
{
  number: '1101',
  type: 'Premier Riverview T',
  sys: 'V',
  status: 'Vacant',
  lastDept: '02/03/2016',
  nextArr: '09/03/2016',
  hkStatus: 'VC',
  tag: 'Ha Linh'
},
{
  number: '1102',
  type: 'Deluxe Double',
  sys: 'O',
  status: 'Arrived',
  lastDept: '05/03/2016',
  nextArr: '-',
  hkStatus: 'OD'
},
{
  number: '1103',
  type: 'Suite Riverview',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '06/03/2016',
  nextArr: '08/03/2016',
  hkStatus: 'OCI'
},
{
  number: '1104',
  type: 'Deluxe Twin',
  sys: 'V',
  status: 'Vacant',
  lastDept: '01/03/2016',
  nextArr: '12/03/2016',
  hkStatus: 'VD'
},
{
  number: '1105',
  type: 'Premier Riverview D',
  sys: 'O',
  status: 'Arrived',
  lastDept: '28/02/2016',
  nextArr: '-',
  hkStatus: 'OC',
  tag: 'Minh Tu'
},
{
  number: '1106',
  type: 'Deluxe Double',
  sys: 'O',
  status: 'Departed / Arrived',
  lastDept: '07/03/2016',
  nextArr: '09/03/2016',
  hkStatus: 'OCI'
},
{
  number: '1107',
  type: 'Suite Riverview',
  sys: 'V',
  status: 'Vacant',
  lastDept: '03/03/2016',
  nextArr: '10/03/2016',
  hkStatus: 'VC'
}];


export const housekeepingStatusStyles: Record<HousekeepingStatus, string> = {
  OCI: 'bg-brand text-white',
  OC: 'bg-lime-500 text-white',
  VC: 'bg-teal-500 text-white',
  VD: 'bg-amber-500 text-white',
  OD: 'bg-rose-500 text-white'
};

export const housekeepingTotalRooms = 181;