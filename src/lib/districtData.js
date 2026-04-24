// Tamil Nadu Anganwadi district dataset for analytics

export const DISTRICT_DATA = [
  { district: "Ariyalur", centres: 774, beneficiaries: 46610 },
  { district: "Chennai", centres: 1806, beneficiaries: 107515 },
  { district: "Coimbatore", centres: 1697, beneficiaries: 133916 },
  { district: "Cuddalore", centres: 2023, beneficiaries: 164766 },
  { district: "Dharmapuri", centres: 1333, beneficiaries: 97070 },
  { district: "Dindigul", centres: 2035, beneficiaries: 114869 },
  { district: "Erode", centres: 2080, beneficiaries: 108166 },
  { district: "Kancheepuram", centres: 2206, beneficiaries: 126744 },
  { district: "Kanniyakumari", centres: 1401, beneficiaries: 108812 },
  { district: "Karur", centres: 1052, beneficiaries: 54708 },
  { district: "Krishnagiri", centres: 1796, beneficiaries: 112331 },
  { district: "Madurai", centres: 2001, beneficiaries: 160327 },
  { district: "Nagapattinam", centres: 1325, beneficiaries: 73856 },
  { district: "Namakkal", centres: 1599, beneficiaries: 69676 },
  { district: "Perambalur", centres: 490, beneficiaries: 34684 },
  { district: "Pudukkottai", centres: 1799, beneficiaries: 97749 },
  { district: "Ramanathapuram", centres: 1454, beneficiaries: 96520 },
  { district: "Salem", centres: 2696, beneficiaries: 230685 },
  { district: "Sivaganga", centres: 1552, beneficiaries: 64902 },
  { district: "Thanjavur", centres: 1749, beneficiaries: 115290 },
  { district: "The Nilgiris", centres: 486, beneficiaries: 16974 },
  { district: "Theni", centres: 1065, beneficiaries: 67614 },
  { district: "Thoothukudi", centres: 1505, beneficiaries: 73224 },
  { district: "Tiruchirappalli", centres: 1850, beneficiaries: 170395 },
  { district: "Tirunelveli", centres: 2562, beneficiaries: 143102 },
  { district: "Tiruppur", centres: 1512, beneficiaries: 90695 },
  { district: "Tiruvallur", centres: 1760, beneficiaries: 92324 },
  { district: "Tiruvannamalai", centres: 2127, beneficiaries: 218048 },
  { district: "Tiruvarur", centres: 1260, beneficiaries: 66002 },
  { district: "Vellore", centres: 2999, beneficiaries: 206219 },
  { district: "Villupuram", centres: 2941, beneficiaries: 221049 },
  { district: "Virudhunagar", centres: 1504, beneficiaries: 91026 },
];

export const getTotalCentres = () => DISTRICT_DATA.reduce((s, d) => s + d.centres, 0);
export const getTotalBeneficiaries = () => DISTRICT_DATA.reduce((s, d) => s + d.beneficiaries, 0);
export const getDistrictNames = () => DISTRICT_DATA.map(d => d.district);
export const getDistrictInfo = (name) => DISTRICT_DATA.find(d => d.district === name);
