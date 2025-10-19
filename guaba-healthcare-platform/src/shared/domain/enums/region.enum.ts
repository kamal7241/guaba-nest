export enum Region {
  KSA = 'KSA',
  UAE = 'UAE',
  EGYPT = 'EGYPT',
  KUWAIT = 'KUWAIT',
  BAHRAIN = 'BAHRAIN',
  QATAR = 'QATAR',
  OMAN = 'OMAN',
  JORDAN = 'JORDAN',
  LEBANON = 'LEBANON'
}

export const RegionInfo = {
  [Region.KSA]: {
    name: 'Saudi Arabia',
    code: 'SA',
    currency: 'SAR',
    timezone: 'Asia/Riyadh',
    language: 'ar',
    countryCode: '+966',
    complianceRequirements: ['HIPAA_EQUIVALENT', 'LOCAL_DATA_RESIDENCY']
  },
  [Region.UAE]: {
    name: 'United Arab Emirates',
    code: 'AE',
    currency: 'AED',
    timezone: 'Asia/Dubai',
    language: 'ar',
    countryCode: '+971',
    complianceRequirements: ['GDPR_EQUIVALENT', 'LOCAL_DATA_RESIDENCY']
  },
  [Region.EGYPT]: {
    name: 'Egypt',
    code: 'EG',
    currency: 'EGP',
    timezone: 'Africa/Cairo',
    language: 'ar',
    countryCode: '+20',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.KUWAIT]: {
    name: 'Kuwait',
    code: 'KW',
    currency: 'KWD',
    timezone: 'Asia/Kuwait',
    language: 'ar',
    countryCode: '+965',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.BAHRAIN]: {
    name: 'Bahrain',
    code: 'BH',
    currency: 'BHD',
    timezone: 'Asia/Bahrain',
    language: 'ar',
    countryCode: '+973',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.QATAR]: {
    name: 'Qatar',
    code: 'QA',
    currency: 'QAR',
    timezone: 'Asia/Qatar',
    language: 'ar',
    countryCode: '+974',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.OMAN]: {
    name: 'Oman',
    code: 'OM',
    currency: 'OMR',
    timezone: 'Asia/Muscat',
    language: 'ar',
    countryCode: '+968',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.JORDAN]: {
    name: 'Jordan',
    code: 'JO',
    currency: 'JOD',
    timezone: 'Asia/Amman',
    language: 'ar',
    countryCode: '+962',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  },
  [Region.LEBANON]: {
    name: 'Lebanon',
    code: 'LB',
    currency: 'LBP',
    timezone: 'Asia/Beirut',
    language: 'ar',
    countryCode: '+961',
    complianceRequirements: ['LOCAL_DATA_RESIDENCY']
  }
};
