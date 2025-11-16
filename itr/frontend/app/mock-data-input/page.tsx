'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface MockDataInput {
  userId: string;
  personalInfo: {
    name: string;
    pan: string;
    aadhaar: string;
    email: string;
    phone: string;
    address: string;
    dateOfBirth: string;
    assessmentYear: string;
    financialYear: string;
  };
  incomeSources: {
    salary: {
      basicSalary: number;
      hra: number;
      specialAllowance: number;
      lta: number;
      bonus: number;
      employerName: string;
      designation: string;
      employeeId: string;
      tan: string;
      grossSalary: number;
      standardDeduction: number;
      professionalTax: number;
      netSalary: number;
      form16Available: boolean;
      form16Details: {
        grossSalary: number;
        exemptAllowances: number;
        deduction80C: number;
        deduction80D: number;
        netSalary: number;
        tdsDeducted: number;
      };
    };
    interest: {
      savingsBank: number;
      fixedDeposits: number;
      recurringDeposits: number;
      bondsDebentures: number;
      taxFreeBonds: number;
      postOffice: number;
      otherInterest: number;
      totalInterest: number;
      tdsDetails: Array<{
        bankName: string;
        interestAmount: number;
        tdsDeducted: number;
        tan: string;
      }>;
    };
    capitalGains: {
      shortTermEquity: number;
      shortTermDebt: number;
      shortTermProperty: number;
      longTermEquity: number;
      longTermDebt: number;
      longTermProperty: number;
      exemptLtcg: number;
      totalCapitalGains: number;
      sttPaid: number;
      indexationBenefit: number;
    };
    houseProperty: {
      selfOccupied: {
        annualValue: number;
        municipalTaxes: number;
        interestOnLoan: number;
        netAnnualValue: number;
      };
      letOut: Array<{
        propertyAddress: string;
        annualRent: number;
        municipalTaxes: number;
        interestOnLoan: number;
        standardDeduction: number;
        netAnnualValue: number;
      }>;
      totalIncome: number;
    };
    crypto: {
      tradingGains: number;
      miningIncome: number;
      stakingRewards: number;
      airdrops: number;
      giftsReceived: number;
      totalCryptoIncome: number;
      vdaTaxRate: number;
    };
    other: {
      businessIncome: number;
      professionalIncome: number;
      commission: number;
      lotteryIncome: number;
      royalty: number;
      familyPension: number;
      agriculturalIncome: number;
      otherSources: number;
      totalOtherIncome: number;
    };
  };
  taxSavings: {
    section80C: {
      ppfContribution: number;
      elssInvestment: number;
      lifeInsurancePremium: number;
      nscInvestment: number;
      ulipContribution: number;
      principalRepayment: number;
      tuitionFees: number;
      fixedDeposit: number;
      seniorCitizenSavings: number;
      employeeProvidentFund: number;
      voluntaryProvidentFund: number;
      sukanyaSamriddhi: number;
      nationalPensionScheme: number;
      total80C: number;
      maxLimit: number;
    };
    section80D: {
      selfFamily: {
        premiumPaid: number;
        preventiveHealthCheckup: number;
        maxLimit: number;
      };
      parents: {
        premiumPaid: number;
        preventiveHealthCheckup: number;
        seniorCitizen: boolean;
        maxLimit: number;
      };
      total80D: number;
      maxTotalLimit: number;
    };
    section80E: {
      principalAmount: number;
    };
    section80G: {
      donations: number;
    };
    section80TTA: {
      savingsInterest: number;
    };
    section80TTB: {
      interestIncome: number;
    };
    taxPayments: {
      tds: {
        salaryTds: number;
        interestTds: number;
        otherTds: number;
        totalTds: number;
      };
      advanceTax: {
        q1: number;
        q2: number;
        q3: number;
        q4: number;
        totalAdvanceTax: number;
      };
      selfAssessmentTax: number;
      totalTaxesPaid: number;
    };
  };
}

export default function MockDataInput() {
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [mockData, setMockData] = useState<MockDataInput>({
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
  });

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'salary', label: 'Salary Income', icon: '💰' },
    { id: 'interest', label: 'Interest Income', icon: '🏦' },
    { id: 'capital', label: 'Capital Gains', icon: '📈' },
    { id: 'property', label: 'House Property', icon: '🏠' },
    { id: 'crypto', label: 'Crypto/VDA', icon: '🪙' },
    { id: 'other', label: 'Other Income', icon: '💼' },
    { id: '80c', label: 'Section 80C', icon: '🛡️' },
    { id: '80d', label: 'Section 80D', icon: '⚕️' },
    { id: 'other-deductions', label: 'Other Deductions', icon: '📋' },
    { id: 'tax-payments', label: 'Tax Payments', icon: '💳' }
  ];

  const handleInputChange = (section: string, field: string, value: any, subSection?: string, index?: number) => {
    setMockData(prev => {
      const updated = { ...prev };
      
      if (subSection && index !== undefined) {
        // Handle array items
        if (!updated[section as keyof MockDataInput][field]) {
          updated[section as keyof MockDataInput][field] = [];
        }
        updated[section as keyof MockDataInput][field][index] = {
          ...updated[section as keyof MockDataInput][field][index],
          [subSection]: value
        };
      } else if (subSection) {
        // Handle nested objects
        updated[section as keyof MockDataInput][field] = {
          ...updated[section as keyof MockDataInput][field],
          [subSection]: value
        };
      } else {
        // Handle direct fields
        updated[section as keyof MockDataInput] = {
          ...updated[section as keyof MockDataInput],
          [field]: value
        };
      }
      
      return updated;
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await fetch('http://localhost:2050/api/mock-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(mockData),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setMessage('Mock data saved successfully! Tax calculations updated.');
      } else {
        setMessage(`Error: ${result.error || 'Failed to save mock data'}`);
      }
    } catch (error) {
      setMessage('Error: Failed to connect to server');
      console.error('Error submitting mock data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            value={mockData.personalInfo.name}
            onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
          <input
            type="text"
            value={mockData.personalInfo.pan}
            onChange={(e) => handleInputChange('personalInfo', 'pan', e.target.value.toUpperCase())}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            maxLength={10}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number</label>
          <input
            type="text"
            value={mockData.personalInfo.aadhaar}
            onChange={(e) => handleInputChange('personalInfo', 'aadhaar', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={mockData.personalInfo.email}
            onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="tel"
            value={mockData.personalInfo.phone}
            onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
          <input
            type="date"
            value={mockData.personalInfo.dateOfBirth}
            onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
        <textarea
          value={mockData.personalInfo.address}
          onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
      </div>
    </div>
  );

  const renderSalaryIncome = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Salary Income Details</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Basic Salary (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.salary.basicSalary}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { ...mockData.incomeSources.salary, basicSalary: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">HRA (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.salary.hra}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { ...mockData.incomeSources.salary, hra: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Special Allowance (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.salary.specialAllowance}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { ...mockData.incomeSources.salary, specialAllowance: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bonus (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.salary.bonus}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { ...mockData.incomeSources.salary, bonus: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employer Name</label>
          <input
            type="text"
            value={mockData.incomeSources.salary.employerName}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { ...mockData.incomeSources.salary, employerName: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">TDS Deducted (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.salary.form16Details.tdsDeducted}
            onChange={(e) => handleInputChange('incomeSources', 'salary', { 
              ...mockData.incomeSources.salary, 
              form16Details: { ...mockData.incomeSources.salary.form16Details, tdsDeducted: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderInterestIncome = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Interest Income Details</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Savings Bank Interest (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.interest.savingsBank}
            onChange={(e) => handleInputChange('incomeSources', 'interest', { ...mockData.incomeSources.interest, savingsBank: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fixed Deposits (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.interest.fixedDeposits}
            onChange={(e) => handleInputChange('incomeSources', 'interest', { ...mockData.incomeSources.interest, fixedDeposits: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Interest (₹)</label>
          <input
            type="number"
            value={mockData.incomeSources.interest.totalInterest}
            onChange={(e) => handleInputChange('incomeSources', 'interest', { ...mockData.incomeSources.interest, totalInterest: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderSection80C = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Section 80C Deductions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">PPF Contribution (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80C.ppfContribution}
            onChange={(e) => handleInputChange('taxSavings', 'section80C', { ...mockData.taxSavings.section80C, ppfContribution: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ELSS Investment (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80C.elssInvestment}
            onChange={(e) => handleInputChange('taxSavings', 'section80C', { ...mockData.taxSavings.section80C, elssInvestment: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Life Insurance Premium (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80C.lifeInsurancePremium}
            onChange={(e) => handleInputChange('taxSavings', 'section80C', { ...mockData.taxSavings.section80C, lifeInsurancePremium: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total 80C (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80C.total80C}
            onChange={(e) => handleInputChange('taxSavings', 'section80C', { ...mockData.taxSavings.section80C, total80C: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderSection80D = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Section 80D Health Insurance</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Self/Family Premium (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80D.selfFamily.premiumPaid}
            onChange={(e) => handleInputChange('taxSavings', 'section80D', { 
              ...mockData.taxSavings.section80D, 
              selfFamily: { ...mockData.taxSavings.section80D.selfFamily, premiumPaid: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Parents Premium (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80D.parents.premiumPaid}
            onChange={(e) => handleInputChange('taxSavings', 'section80D', { 
              ...mockData.taxSavings.section80D, 
              parents: { ...mockData.taxSavings.section80D.parents, premiumPaid: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total 80D (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.section80D.total80D}
            onChange={(e) => handleInputChange('taxSavings', 'section80D', { ...mockData.taxSavings.section80D, total80D: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderTaxPayments = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Tax Payments</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Salary TDS (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.taxPayments.tds.salaryTds}
            onChange={(e) => handleInputChange('taxSavings', 'taxPayments', { 
              ...mockData.taxSavings.taxPayments, 
              tds: { ...mockData.taxSavings.taxPayments.tds, salaryTds: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Interest TDS (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.taxPayments.tds.interestTds}
            onChange={(e) => handleInputChange('taxSavings', 'taxPayments', { 
              ...mockData.taxSavings.taxPayments, 
              tds: { ...mockData.taxSavings.taxPayments.tds, interestTds: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Advance Tax (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.taxPayments.advanceTax.totalAdvanceTax}
            onChange={(e) => handleInputChange('taxSavings', 'taxPayments', { 
              ...mockData.taxSavings.taxPayments, 
              advanceTax: { ...mockData.taxSavings.taxPayments.advanceTax, totalAdvanceTax: Number(e.target.value) }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Taxes Paid (₹)</label>
          <input
            type="number"
            value={mockData.taxSavings.taxPayments.totalTaxesPaid}
            onChange={(e) => handleInputChange('taxSavings', 'taxPayments', { ...mockData.taxSavings.taxPayments, totalTaxesPaid: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return renderPersonalInfo();
      case 'salary':
        return renderSalaryIncome();
      case 'interest':
        return renderInterestIncome();
      case '80c':
        return renderSection80C();
      case '80d':
        return renderSection80D();
      case 'tax-payments':
        return renderTaxPayments();
      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-600">This section is under development. Please use the available sections above.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Mock Data Input System</h1>
            <p className="text-blue-100 mt-1">Configure your custom tax data for demonstration</p>
          </div>

          <div className="p-6">
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-4 rounded-md ${
                  message.includes('Error') 
                    ? 'bg-red-50 border border-red-200 text-red-700' 
                    : 'bg-green-50 border border-green-200 text-green-700'
                }`}
              >
                {message}
              </motion.div>
            )}

            {/* User ID Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
              <input
                type="text"
                value={mockData.userId}
                onChange={(e) => setMockData(prev => ({ ...prev, userId: e.target.value }))}
                className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter user ID for this mock data"
              />
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <span className="mr-2">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="mb-6">
              {renderTabContent()}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                <p>💡 <strong>Tip:</strong> Fill in the sections above with your custom mock data.</p>
                <p>The system will automatically calculate tax liabilities based on your input.</p>
              </div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200"
              >
                {loading ? 'Saving...' : 'Save Mock Data'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}