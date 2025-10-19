export enum Currency {
  SAR = 'SAR', // Saudi Riyal
  AED = 'AED', // UAE Dirham
  EGP = 'EGP', // Egyptian Pound
  USD = 'USD', // US Dollar
  EUR = 'EUR', // Euro
  GBP = 'GBP', // British Pound
  KWD = 'KWD', // Kuwaiti Dinar
  BHD = 'BHD', // Bahraini Dinar
  QAR = 'QAR', // Qatari Riyal
  OMR = 'OMR', // Omani Rial
}

export const CurrencyInfo = {
  [Currency.SAR]: {
    name: 'Saudi Riyal',
    symbol: 'ر.س',
    decimals: 2,
    region: 'KSA'
  },
  [Currency.AED]: {
    name: 'UAE Dirham',
    symbol: 'د.إ',
    decimals: 2,
    region: 'UAE'
  },
  [Currency.EGP]: {
    name: 'Egyptian Pound',
    symbol: 'ج.م',
    decimals: 2,
    region: 'EGYPT'
  },
  [Currency.USD]: {
    name: 'US Dollar',
    symbol: '$',
    decimals: 2,
    region: 'GLOBAL'
  },
  [Currency.EUR]: {
    name: 'Euro',
    symbol: '€',
    decimals: 2,
    region: 'GLOBAL'
  },
  [Currency.GBP]: {
    name: 'British Pound',
    symbol: '£',
    decimals: 2,
    region: 'GLOBAL'
  },
  [Currency.KWD]: {
    name: 'Kuwaiti Dinar',
    symbol: 'د.ك',
    decimals: 3,
    region: 'KUWAIT'
  },
  [Currency.BHD]: {
    name: 'Bahraini Dinar',
    symbol: '.د.ب',
    decimals: 3,
    region: 'BAHRAIN'
  },
  [Currency.QAR]: {
    name: 'Qatari Riyal',
    symbol: 'ر.ق',
    decimals: 2,
    region: 'QATAR'
  },
  [Currency.OMR]: {
    name: 'Omani Rial',
    symbol: 'ر.ع.',
    decimals: 3,
    region: 'OMAN'
  }
};
