// API utility functions for mock data
const API_BASE_URL = 'http://localhost:2050/api';

export interface MockDataResponse {
  success: boolean;
  data?: any;
  calculations?: {
    totalIncome: number;
    totalDeductions: number;
    taxableIncome: number;
    taxLiabilityOld: number;
    taxLiabilityNew: number;
    taxPayable: number;
    refund: number;
  };
  message?: string;
  error?: string;
}

// Save mock data
export async function saveMockData(mockData: any): Promise<MockDataResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/mock-data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mockData),
    });
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error saving mock data:', error);
    return {
      success: false,
      error: 'Failed to connect to server'
    };
  }
}

// Get mock data by user ID
export async function getMockData(userId: string): Promise<MockDataResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/mock-data/${userId}`);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching mock data:', error);
    return {
      success: false,
      error: 'Failed to connect to server'
    };
  }
}

// Update mock data
export async function updateMockData(userId: string, updates: any): Promise<MockDataResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/mock-data/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error updating mock data:', error);
    return {
      success: false,
      error: 'Failed to connect to server'
    };
  }
}

// Delete mock data
export async function deleteMockData(userId: string): Promise<MockDataResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/mock-data/${userId}`, {
      method: 'DELETE',
    });
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error deleting mock data:', error);
    return {
      success: false,
      error: 'Failed to connect to server'
    };
  }
}

// Get all mock data (admin function)
export async function getAllMockData(): Promise<MockDataResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/mock-data`);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching all mock data:', error);
    return {
      success: false,
      error: 'Failed to connect to server'
    };
  }
}

// Utility function to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Utility function to format number with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

// Sample mock data template
export const sampleMockData = {
  userId: 'demo-user',
  personalInfo: {
    name: 'Rahul Sharma',
    pan: 'ABCPD1234E',
    aadhaar: '1234-5678-9012',
    email: 'rahul.sharma@email.com',
    phone: '9876543210',
    address: '123, Main Street, Mumbai, Maharashtra 400001',
    dateOfBirth: '1985-06-15',
    assessmentYear: '2024-25',
    financialYear: '2023-24'
  },
  incomeSources: {
    salary: {
      basicSalary: 1800000,
      hra: 720000,
      specialAllowance: 300000,
      lta: 50000,
      bonus: 200000,
      employerName: 'Tech Solutions India Pvt Ltd',
      designation: 'Senior Software Engineer',
      employeeId: 'EMP12345',
      tan: 'MUMT12345A',
      grossSalary: 2400000,
      standardDeduction: 50000,
      professionalTax: 2400,
      netSalary: 2347600,
      form16Available: true,
      form16Details: {
        grossSalary: 2400000,
        exemptAllowances: 720000,
        deduction80C: 150000,
        deduction80D: 25000,
        netSalary: 1505000,
        tdsDeducted: 175000
      }
    },
    interest: {
      savingsBank: 8500,
      fixedDeposits: 45000,
      recurringDeposits: 12000,
      bondsDebentures: 8000,
      taxFreeBonds: 5000,
      postOffice: 15000,
      otherInterest: 6500,
      totalInterest: 85000,
      tdsDetails: [
        {
          bankName: 'State Bank of India',
          interestAmount: 35000,
          tdsDeducted: 3500,
          tan: 'SBIT00123A'
        },
        {
          bankName: 'HDFC Bank',
          interestAmount: 25000,
          tdsDeducted: 2500,
          tan: 'HDFC00456B'
        }
      ]
    },
    capitalGains: {
      shortTermEquity: 125000,
      shortTermDebt: 35000,
      shortTermProperty: 0,
      longTermEquity: 250000,
      longTermDebt: 80000,
      longTermProperty: 150000,
      exemptLtcg: 100000,
      totalCapitalGains: 440000,
      sttPaid: 2500,
      indexationBenefit: 15000
    },
    houseProperty: {
      selfOccupied: {
        annualValue: 0,
        municipalTaxes: 0,
        interestOnLoan: 200000,
        netAnnualValue: -200000
      },
      letOut: [],
      totalIncome: -200000
    },
    crypto: {
      tradingGains: 180000,
      miningIncome: 0,
      stakingRewards: 25000,
      airdrops: 0,
      giftsReceived: 0,
      totalCryptoIncome: 205000,
      vdaTaxRate: 30
    },
    other: {
      businessIncome: 0,
      professionalIncome: 0,
      commission: 0,
      lotteryIncome: 0,
      royalty: 0,
      familyPension: 0,
      agriculturalIncome: 0,
      otherSources: 0,
      totalOtherIncome: 0
    }
  },
  taxSavings: {
    section80C: {
      ppfContribution: 50000,
      elssInvestment: 25000,
      lifeInsurancePremium: 35000,
      nscInvestment: 15000,
      ulipContribution: 0,
      principalRepayment: 0,
      tuitionFees: 0,
      fixedDeposit: 0,
      seniorCitizenSavings: 0,
      employeeProvidentFund: 25000,
      voluntaryProvidentFund: 0,
      sukanyaSamriddhi: 0,
      nationalPensionScheme: 0,
      total80C: 150000,
      maxLimit: 150000
    },
    section80D: {
      selfFamily: {
        premiumPaid: 20000,
        preventiveHealthCheckup: 5000,
        maxLimit: 25000
      },
      parents: {
        premiumPaid: 15000,
        preventiveHealthCheckup: 0,
        seniorCitizen: false,
        maxLimit: 25000
      },
      total80D: 35000,
      maxTotalLimit: 100000
    },
    section80E: {
      principalAmount: 0
    },
    section80G: {
      donations: 5000
    },
    section80TTA: {
      savingsInterest: 8500
    },
    section80TTB: {
      interestIncome: 0
    },
    taxPayments: {
      tds: {
        salaryTds: 175000,
        interestTds: 6000,
        otherTds: 0,
        totalTds: 181000
      },
      advanceTax: {
        q1: 15000,
        q2: 15000,
        q3: 10000,
        q4: 10000,
        totalAdvanceTax: 50000
      },
      selfAssessmentTax: 0,
      totalTaxesPaid: 231000
    }
  }
};