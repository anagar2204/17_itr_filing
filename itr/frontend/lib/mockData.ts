// Comprehensive Mock Data for ITR Filing Demo
export interface MockPersonalInfo {
  firstName: string
  middleName: string
  lastName: string
  dob: string
  fatherName: string
  aadhaar: string
  pan: string
  mobile: string
  email: string
  doorNo: string
  street: string
  locality: string
  pincode: string
  city: string
  state: string
  country: string
}

export interface MockIncomeSource {
  type: 'salary' | 'interest' | 'capital-gains' | 'house-property' | 'crypto' | 'other'
  amount: number
  details: any
}

export interface MockTaxSaving {
  section: '80C' | '80D' | '80E' | '80G' | '80TTA' | '80TTB' | 'other'
  amount: number
  description: string
}

export interface MockTaxData {
  personalInfo: MockPersonalInfo
  incomeSources: MockIncomeSource[]
  taxSavings: MockTaxSaving[]
  tdsPaid: number
  advanceTax: number
  selfAssessmentTax: number
  carryForwardLosses: number
}

// Detailed income source interfaces
export interface SalaryIncomeDetails {
  basicSalary: number
  hra: number
  specialAllowance: number
  lta: number
  bonus: number
  employerName: string
  designation: string
  employeeId: string
  tan: string
  grossSalary: number
  standardDeduction: number
  professionalTax: number
  netSalary: number
  form16Available: boolean
  form16Details: {
    grossSalary: number
    exemptAllowances: number
    deduction80C: number
    deduction80D: number
    netSalary: number
    tdsDeducted: number
  }
}

export interface InterestIncomeDetails {
  totalInterestIncome: number
  savingsAccountInterest: number
  fixedDepositInterest: number
  recurringDepositInterest: number
  sources: {
    bank: string
    accountType: string
    amount: number
    pan: string
    tdsDeducted: number
  }[]
}

export interface CapitalGainsDetails {
  totalCapitalGains: number
  shortTerm: {
    equity: number
    debt: number
    mutualFunds: number
    property: number
  }
  longTerm: {
    equity: number
    debt: number
    mutualFunds: number
    property: number
  }
  transactions: {
    type: string
    asset: string
    amount: number
    purchaseDate: string
    saleDate: string
    purchasePrice: number
    salePrice: number
    tdsDeducted: number
  }[]
  exemptions: {
    section54: number
    section54EC: number
    section54F: number
  }
}

export interface HousePropertyDetails {
  propertyAddress: string
  propertyType: string
  coOwnership: boolean
  coOwners: string[]
  annualRent: number
  municipalTaxes: number
  netAnnualValue: number
  standardDeduction: number
  interestOnLoan: number
  netIncome: number
  preConstructionInterest: number
  preConstructionPeriod: string
}

export interface CryptoDetails {
  totalCryptoIncome: number
  transactions: {
    asset: string
    amount: number
    purchaseDate: string
    saleDate: string
    purchasePrice: number
    salePrice: number
    quantity: number
    exchange: string
    tdsDeducted: number
  }[]
  miningIncome: number
  stakingIncome: number
  airdrops: number
  giftsReceived: number
  giftsGiven: number
}

export interface OtherIncomeDetails {
  totalOtherIncome: number
  sources: {
    type: string
    amount: number
    description: string
    tdsDeducted: number
    exemptUnderSection: string
  }[]
}

// Realistic mock data for a software engineer in Bangalore
export const mockPersonalInfo: MockPersonalInfo = {
  firstName: 'Rajesh',
  middleName: 'Kumar',
  lastName: 'Sharma',
  dob: '1988-03-15',
  fatherName: 'Suresh Kumar Sharma',
  aadhaar: '123456789012',
  pan: 'ABCDE1234F',
  mobile: '9876543210',
  email: 'rajesh.sharma@email.com',
  doorNo: 'A-1201',
  street: 'Prestige Shantiniketan',
  locality: 'Whitefield Main Road, ITPL',
  pincode: '560066',
  city: 'Bangalore',
  state: 'Karnataka',
  country: 'India'
}

// Comprehensive income sources with detailed valid data
export const mockIncomeSources: MockIncomeSource[] = [
  {
    type: 'salary',
    amount: 2400000,
    details: {
      basicSalary: 1500000,
      hra: 600000,
      specialAllowance: 200000,
      lta: 50000,
      bonus: 50000,
      employerName: 'TechCorp Solutions Pvt Ltd',
      designation: 'Senior Software Engineer',
      employeeId: 'EMP12345',
      tan: 'BLRT12345A',
      grossSalary: 2400000,
      standardDeduction: 50000,
      professionalTax: 2400,
      netSalary: 2347600,
      form16Available: true,
      form16Details: {
        grossSalary: 2400000,
        exemptAllowances: 650000,
        deduction80C: 150000,
        deduction80D: 50000,
        netSalary: 2347600,
        tdsDeducted: 285000
      }
    } as SalaryIncomeDetails
  },
  {
    type: 'interest',
    amount: 85000,
    details: {
      totalInterestIncome: 85000,
      savingsAccountInterest: 35000,
      fixedDepositInterest: 45000,
      recurringDepositInterest: 5000,
      sources: [
        { 
          bank: 'HDFC Bank', 
          accountType: 'Savings Account', 
          amount: 35000, 
          pan: 'AAACH1234A',
          tdsDeducted: 3500
        },
        { 
          bank: 'State Bank of India', 
          accountType: 'Fixed Deposit', 
          amount: 45000, 
          pan: 'AABCS5678B',
          tdsDeducted: 4500
        },
        { 
          bank: 'ICICI Bank', 
          accountType: 'Recurring Deposit', 
          amount: 5000, 
          pan: 'AACC9012C',
          tdsDeducted: 500
        }
      ]
    } as InterestIncomeDetails
  },
  {
    type: 'capital-gains',
    amount: 450000,
    details: {
      totalCapitalGains: 450000,
      shortTerm: {
        equity: 200000,
        debt: 50000,
        mutualFunds: 25000,
        property: 0
      },
      longTerm: {
        equity: 150000,
        debt: 25000,
        mutualFunds: 0,
        property: 0
      },
      transactions: [
        { 
          type: 'STCG-Equity', 
          asset: 'Reliance Industries Shares', 
          amount: 200000, 
          purchaseDate: '2023-01-15', 
          saleDate: '2023-08-20',
          purchasePrice: 1800000,
          salePrice: 2000000,
          tdsDeducted: 0
        },
        { 
          type: 'LTCG-Equity', 
          asset: 'TCS Shares', 
          amount: 150000, 
          purchaseDate: '2020-03-10', 
          saleDate: '2023-09-15',
          purchasePrice: 1200000,
          salePrice: 1350000,
          tdsDeducted: 0
        },
        { 
          type: 'STCG-Debt', 
          asset: 'SBI Debt Fund', 
          amount: 50000, 
          purchaseDate: '2023-02-01', 
          saleDate: '2023-11-30',
          purchasePrice: 500000,
          salePrice: 550000,
          tdsDeducted: 0
        },
        { 
          type: 'LTCG-Debt', 
          asset: 'HDFC Debt Fund', 
          amount: 25000, 
          purchaseDate: '2021-04-15', 
          saleDate: '2023-12-01',
          purchasePrice: 400000,
          salePrice: 425000,
          tdsDeducted: 0
        }
      ],
      exemptions: {
        section54: 0,
        section54EC: 0,
        section54F: 0
      }
    } as CapitalGainsDetails
  },
  {
    type: 'house-property',
    amount: 180000,
    details: {
      propertyAddress: 'Flat No 203, Prestige Lakeside Habitat, Bangalore - 560066',
      propertyType: 'Residential - Let Out',
      coOwnership: false,
      coOwners: [],
      annualRent: 240000,
      municipalTaxes: 12000,
      netAnnualValue: 228000,
      standardDeduction: 68400,
      interestOnLoan: 0,
      netIncome: 159600,
      preConstructionInterest: 0,
      preConstructionPeriod: 'N/A'
    } as HousePropertyDetails
  },
  {
    type: 'crypto',
    amount: 125000,
    details: {
      totalCryptoIncome: 125000,
      transactions: [
        { 
          asset: 'Bitcoin (BTC)', 
          amount: 75000, 
          purchaseDate: '2022-01-10', 
          saleDate: '2023-07-15', 
          purchasePrice: 2500000, 
          salePrice: 2575000,
          quantity: 0.5,
          exchange: 'WazirX',
          tdsDeducted: 7500
        },
        { 
          asset: 'Ethereum (ETH)', 
          amount: 50000, 
          purchaseDate: '2022-06-20', 
          saleDate: '2023-10-05', 
          purchasePrice: 800000, 
          salePrice: 850000,
          quantity: 2.5,
          exchange: 'CoinDCX',
          tdsDeducted: 5000
        }
      ],
      miningIncome: 0,
      stakingIncome: 0,
      airdrops: 0,
      giftsReceived: 0,
      giftsGiven: 0
    } as CryptoDetails
  },
  {
    type: 'other',
    amount: 65000,
    details: {
      totalOtherIncome: 65000,
      sources: [
        { 
          type: 'Freelance Income', 
          amount: 50000, 
          description: 'Web development projects - Upwork platform',
          tdsDeducted: 5000,
          exemptUnderSection: 'N/A'
        },
        { 
          type: 'Dividend Income', 
          amount: 15000, 
          description: 'Mutual fund dividends from HDFC Top 100 Fund',
          tdsDeducted: 1500,
          exemptUnderSection: '10(35)'
        }
      ]
    } as OtherIncomeDetails
  }
]

// Detailed tax saving interfaces
export interface Section80CDetails {
  total80C: number
  ppf: number
  elss: number
  lifeInsurance: number
  nps: number
  homeLoanPrincipal: number
  tuitionFees: number
  fixedDeposit: number
  seniorCitizenSavings: number
  nationalSavingsCertificate: number
}

export interface Section80DDetails {
  total80D: number
  selfSpouse: number
  parents: number
  preventiveHealthCheckup: number
  seniorCitizenParents: number
  medicalExpenditure: number
}

export interface TaxPayments {
  totalTaxesPaid: number
  tdsSalary: number
  tdsInterest: number
  tdsCrypto: number
  tdsOther: number
  advanceTax: number
  selfAssessmentTax: number
}

// Comprehensive tax savings and deductions with detailed breakdown
export const mockTaxSavings: MockTaxSaving[] = [
  {
    section: '80C',
    amount: 150000,
    description: 'Total 80C investments - PPF, ELSS, Life Insurance, NPS, Home Loan Principal'
  },
  {
    section: '80D',
    amount: 50000,
    description: 'Medical insurance premiums - Self (₹25,000) + Parents (₹25,000)'
  },
  {
    section: '80E',
    amount: 25000,
    description: 'Education loan interest for MBA degree'
  },
  {
    section: '80G',
    amount: 15000,
    description: 'Donations to PM CARES Fund (100% deduction)'
  },
  {
    section: '80TTA',
    amount: 10000,
    description: 'Savings account interest from HDFC Bank'
  }
]

// Detailed section breakdowns
export const section80CDetails: Section80CDetails = {
  total80C: 150000,
  ppf: 50000,
  elss: 60000,
  lifeInsurance: 25000,
  nps: 10000,
  homeLoanPrincipal: 0,
  tuitionFees: 0,
  fixedDeposit: 5000,
  seniorCitizenSavings: 0,
  nationalSavingsCertificate: 0
}

export const section80DDetails: Section80DDetails = {
  total80D: 50000,
  selfSpouse: 25000,
  parents: 25000,
  preventiveHealthCheckup: 5000,
  seniorCitizenParents: 0,
  medicalExpenditure: 0
}

export const taxPayments: TaxPayments = {
  totalTaxesPaid: 410000,
  tdsSalary: 285000,
  tdsInterest: 10500,
  tdsCrypto: 12500,
  tdsOther: 6500,
  advanceTax: 125000,
  selfAssessmentTax: 0
}

// Complete tax data
export const mockTaxData: MockTaxData = {
  personalInfo: mockPersonalInfo,
  incomeSources: mockIncomeSources,
  taxSavings: mockTaxSavings,
  tdsPaid: 285000, // TDS deducted by employer and banks
  advanceTax: 125000, // Advance tax paid
  selfAssessmentTax: 0, // Will be calculated
  carryForwardLosses: 50000 // Previous year losses
}

// Tax calculation utilities with accurate Indian tax laws
export const calculateTotalIncome = (incomeSources: MockIncomeSource[]): number => {
  return incomeSources.reduce((total, source) => total + source.amount, 0)
}

export const calculateTotalDeductions = (taxSavings: MockTaxSaving[]): number => {
  return taxSavings.reduce((total, saving) => total + saving.amount, 0)
}

export const calculateNetTaxableIncome = (incomeSources: MockIncomeSource[], taxSavings: MockTaxSaving[]): number => {
  const totalIncome = calculateTotalIncome(incomeSources)
  const totalDeductions = calculateTotalDeductions(taxSavings)
  return Math.max(0, totalIncome - totalDeductions)
}

// Accurate Indian tax calculation for FY 2023-24 (Old Regime)
export const calculateTaxLiability = (netTaxableIncome: number): {
  taxLiability: number
  cess: number
  totalTaxLiability: number
  taxSlabs: Array<{min: number, max: number, rate: number, amount: number}>
} => {
  let taxLiability = 0
  const taxSlabs = [
    { min: 0, max: 250000, rate: 0, amount: 0 },
    { min: 250001, max: 500000, rate: 5, amount: 0 },
    { min: 500001, max: 1000000, rate: 20, amount: 0 },
    { min: 1000001, max: Infinity, rate: 30, amount: 0 }
  ]

  let remainingIncome = netTaxableIncome

  for (const slab of taxSlabs) {
    if (remainingIncome > slab.min) {
      const taxableInSlab = Math.min(remainingIncome, slab.max) - slab.min
      if (taxableInSlab > 0) {
        slab.amount = taxableInSlab * (slab.rate / 100)
        taxLiability += slab.amount
      }
    }
  }

  // Apply Section 87A rebate if applicable
  if (netTaxableIncome <= 500000) {
    taxLiability = Math.max(0, taxLiability - 12500)
  }

  const cess = taxLiability * 0.04 // 4% Health and Education Cess
  const totalTaxLiability = taxLiability + cess

  return {
    taxLiability,
    cess,
    totalTaxLiability,
    taxSlabs: taxSlabs.filter(slab => slab.amount > 0)
  }
}

// New regime tax calculation for comparison
export const calculateNewRegimeTax = (netTaxableIncome: number): {
  taxLiability: number
  cess: number
  totalTaxLiability: number
} => {
  let taxLiability = 0
  
  const newRegimeSlabs = [
    { min: 0, max: 300000, rate: 0 },
    { min: 300001, max: 600000, rate: 5 },
    { min: 600001, max: 900000, rate: 10 },
    { min: 900001, max: 1200000, rate: 15 },
    { min: 1200001, max: 1500000, rate: 20 },
    { min: 1500001, max: Infinity, rate: 30 }
  ]

  for (const slab of newRegimeSlabs) {
    if (netTaxableIncome > slab.min) {
      const taxableInSlab = Math.min(netTaxableIncome, slab.max) - slab.min
      if (taxableInSlab > 0) {
        taxLiability += taxableInSlab * (slab.rate / 100)
      }
    }
  }

  // Apply Section 87A rebate if applicable
  if (netTaxableIncome <= 700000) {
    taxLiability = Math.max(0, taxLiability - 25000)
  }

  const cess = taxLiability * 0.04
  const totalTaxLiability = taxLiability + cess

  return {
    taxLiability,
    cess,
    totalTaxLiability
  }
}

// Age-based tax regime selection with proper logic
export const getRecommendedTaxRegime = (dob: string, totalIncome: number, totalDeductions: number): 'old' | 'new' => {
  const birthYear = new Date(dob).getFullYear()
  const currentYear = new Date().getFullYear()
  const age = currentYear - birthYear
  
  // Calculate tax under both regimes
  const oldRegimeTax = calculateTaxLiability(Math.max(0, totalIncome - totalDeductions))
  const newRegimeTax = calculateNewRegimeTax(totalIncome)
  
  // Recommend regime with lower tax liability
  return oldRegimeTax.totalTaxLiability < newRegimeTax.totalTaxLiability ? 'old' : 'new'
}

// Mock API responses with accurate tax calculations
export const mockApiResponses = {
  personalInfo: {
    success: true,
    message: 'Personal information saved successfully',
    data: mockPersonalInfo,
    verification: {
      panVerified: true,
      aadhaarVerified: true,
      mobileVerified: true,
      emailVerified: true
    }
  },
  
  incomeSources: {
    success: true,
    message: 'Income sources saved successfully',
    data: mockIncomeSources,
    summary: {
      totalIncome: calculateTotalIncome(mockIncomeSources),
      totalTDS: 410000,
      incomeBreakdown: {
        salary: 2400000,
        interest: 85000,
        capitalGains: 450000,
        houseProperty: 180000,
        crypto: 125000,
        other: 65000
      },
      detailedBreakdown: {
        salary: mockIncomeSources[0].details,
        interest: mockIncomeSources[1].details,
        capitalGains: mockIncomeSources[2].details,
        houseProperty: mockIncomeSources[3].details,
        crypto: mockIncomeSources[4].details,
        other: mockIncomeSources[5].details
      }
    }
  },
  
  taxSavings: {
    success: true,
    message: 'Tax savings saved successfully',
    data: mockTaxSavings,
    summary: {
      totalDeductions: calculateTotalDeductions(mockTaxSavings),
      deductionBreakdown: {
        '80C': 150000,
        '80D': 50000,
        '80E': 25000,
        '80G': 15000,
        '80TTA': 10000
      },
      detailedSections: {
        section80C: section80CDetails,
        section80D: section80DDetails,
        taxPayments: taxPayments
      }
    }
  },
  
  taxCalculation: (() => {
    const totalIncome = calculateTotalIncome(mockIncomeSources)
    const totalDeductions = calculateTotalDeductions(mockTaxSavings)
    const netTaxableIncome = calculateNetTaxableIncome(mockIncomeSources, mockTaxSavings)
    const oldRegimeTax = calculateTaxLiability(netTaxableIncome)
    const newRegimeTax = calculateNewRegimeTax(totalIncome)
    const recommendedRegime = getRecommendedTaxRegime(mockPersonalInfo.dob, totalIncome, totalDeductions)
    
    return {
      success: true,
      message: 'Tax calculation completed successfully',
      data: {
        regime: recommendedRegime,
        totalIncome,
        totalDeductions,
        netTaxableIncome,
        taxLiability: oldRegimeTax.taxLiability,
        cess: oldRegimeTax.cess,
        totalTaxLiability: oldRegimeTax.totalTaxLiability,
        effectiveTaxRate: parseFloat(((oldRegimeTax.totalTaxLiability / totalIncome) * 100).toFixed(2)),
        taxSlabs: oldRegimeTax.taxSlabs,
        tdsPaid: taxPayments.totalTaxesPaid,
        advanceTaxPaid: taxPayments.advanceTax,
        selfAssessmentTax: taxPayments.selfAssessmentTax,
        balanceTaxPayable: Math.max(0, oldRegimeTax.totalTaxLiability - taxPayments.totalTaxesPaid - taxPayments.advanceTax - taxPayments.selfAssessmentTax),
        refund: Math.max(0, taxPayments.totalTaxesPaid + taxPayments.advanceTax + taxPayments.selfAssessmentTax - oldRegimeTax.totalTaxLiability),
        regimeComparison: {
          oldRegime: { 
            tax: oldRegimeTax.totalTaxLiability, 
            effectiveRate: parseFloat(((oldRegimeTax.totalTaxLiability / totalIncome) * 100).toFixed(2)),
            netTaxableIncome: netTaxableIncome
          },
          newRegime: { 
            tax: newRegimeTax.totalTaxLiability, 
            effectiveRate: parseFloat(((newRegimeTax.totalTaxLiability / totalIncome) * 100).toFixed(2)),
            netTaxableIncome: totalIncome
          }
        },
        savings: Math.abs(oldRegimeTax.totalTaxLiability - newRegimeTax.totalTaxLiability)
      }
    }
  })()
}

export default {
  mockPersonalInfo,
  mockIncomeSources,
  mockTaxSavings,
  mockTaxData,
  mockApiResponses,
  calculateTotalIncome,
  calculateTotalDeductions,
  calculateNetTaxableIncome,
  getRecommendedTaxRegime
}