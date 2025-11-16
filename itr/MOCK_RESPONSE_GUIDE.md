# Complete Income Tax Functions & Deductions Guide
## Mock Response Input Document

### Overview
This document provides a comprehensive guide for inputting mock responses for all income tax functions and deductions available in the Indian tax system. Use this to create realistic test scenarios for ITR filing.

---

## 📊 INCOME SOURCES

### 1. SALARY INCOME
**Components:**
- Basic Salary
- House Rent Allowance (HRA)
- Special Allowance
- Leave Travel Allowance (LTA)
- Bonus/Incentives
- Employer's PF Contribution
- Gratuity
- Professional Tax
- Standard Deduction (₹50,000)

**Required Fields:**
```json
{
  "basicSalary": 0,
  "hra": 0,
  "specialAllowance": 0,
  "lta": 0,
  "bonus": 0,
  "employerName": "",
  "designation": "",
  "employeeId": "",
  "tan": "",
  "grossSalary": 0,
  "standardDeduction": 50000,
  "professionalTax": 0,
  "netSalary": 0,
  "form16Available": true/false,
  "tdsDeducted": 0
}
```

### 2. INTEREST INCOME
**Sources:**
- Savings Account Interest
- Fixed Deposit Interest
- Recurring Deposit Interest
- Bonds/Debentures Interest
- Post Office Savings Interest

**Required Fields:**
```json
{
  "totalInterestIncome": 0,
  "savingsAccountInterest": 0,
  "fixedDepositInterest": 0,
  "recurringDepositInterest": 0,
  "sources": [
    {
      "bank": "",
      "accountType": "",
      "amount": 0,
      "pan": "",
      "tdsDeducted": 0
    }
  ]
}
```

### 3. CAPITAL GAINS
**Types:**
- Short Term Capital Gains (STCG)
- Long Term Capital Gains (LTCG)
- Equity/Mutual Funds
- Property/Land
- Gold/Jewelry
- Debt Instruments

**Required Fields:**
```json
{
  "totalCapitalGains": 0,
  "shortTerm": {
    "equity": 0,
    "debt": 0,
    "mutualFunds": 0,
    "property": 0,
    "gold": 0
  },
  "longTerm": {
    "equity": 0,
    "debt": 0,
    "mutualFunds": 0,
    "property": 0,
    "gold": 0
  },
  "transactions": [
    {
      "type": "",
      "asset": "",
      "amount": 0,
      "purchaseDate": "",
      "saleDate": "",
      "purchasePrice": 0,
      "salePrice": 0,
      "tdsDeducted": 0
    }
  ],
  "exemptions": {
    "section54": 0,
    "section54EC": 0,
    "section54F": 0
  }
}
```

### 4. HOUSE PROPERTY
**Types:**
- Self-Occupied Property
- Let-Out Property
- Deemed Let-Out Property

**Required Fields:**
```json
{
  "propertyAddress": "",
  "propertyType": "",
  "coOwnership": true/false,
  "coOwners": [],
  "annualRent": 0,
  "municipalTaxes": 0,
  "netAnnualValue": 0,
  "standardDeduction": 0,
  "interestOnLoan": 0,
  "netIncome": 0,
  "preConstructionInterest": 0
}
```

### 5. CRYPTO/VDA INCOME
**Types:**
- Trading Profits
- Mining Income
- Staking Rewards
- Airdrops
- Gifts

**Required Fields:**
```json
{
  "totalCryptoIncome": 0,
  "transactions": [
    {
      "asset": "",
      "amount": 0,
      "purchaseDate": "",
      "saleDate": "",
      "purchasePrice": 0,
      "salePrice": 0,
      "quantity": 0,
      "exchange": "",
      "tdsDeducted": 0
    }
  ],
  "miningIncome": 0,
  "stakingIncome": 0,
  "airdrops": 0,
  "giftsReceived": 0,
  "giftsGiven": 0
}
```

### 6. OTHER INCOME
**Sources:**
- Freelance Income
- Dividend Income
- Lottery/Gambling
- Gifts (Taxable)
- Family Pension
- Agricultural Income

**Required Fields:**
```json
{
  "totalOtherIncome": 0,
  "sources": [
    {
      "type": "",
      "amount": 0,
      "description": "",
      "tdsDeducted": 0,
      "exemptUnderSection": ""
    }
  ]
}
```

---

## 💰 TAX DEDUCTIONS & EXEMPTIONS

### SECTION 80C (Maximum: ₹1,50,000)
**Eligible Investments:**
- Public Provident Fund (PPF)
- Employee Provident Fund (EPF)
- Equity Linked Savings Scheme (ELSS)
- Life Insurance Premium
- National Savings Certificate (NSC)
- 5-Year Fixed Deposits
- Senior Citizen Savings Scheme
- Sukanya Samriddhi Yojana
- Home Loan Principal Repayment
- Children's Tuition Fees
- National Pension System (NPS) - Tier I

**Input Format:**
```json
{
  "section80C": {
    "total80C": 0,
    "ppf": 0,
    "elss": 0,
    "lifeInsurance": 0,
    "nps": 0,
    "homeLoanPrincipal": 0,
    "tuitionFees": 0,
    "fixedDeposit": 0,
    "seniorCitizenSavings": 0,
    "nationalSavingsCertificate": 0,
    "epf": 0
  }
}
```

### SECTION 80D (Health Insurance)
**Limits:**
- Self & Family (Under 60): ₹25,000
- Self & Family (Senior Citizen): ₹50,000
- Parents (Under 60): ₹25,000
- Parents (Senior Citizen): ₹50,000
- Preventive Health Checkup: ₹5,000 (within overall limit)

**Input Format:**
```json
{
  "section80D": {
    "total80D": 0,
    "selfSpouse": 0,
    "parents": 0,
    "preventiveHealthCheckup": 0,
    "seniorCitizenParents": 0,
    "medicalExpenditure": 0
  }
}
```

### SECTION 80E (Education Loan Interest)
- No upper limit
- Available for 8 years
- Must be for higher education

**Input Format:**
```json
{
  "section80E": 0,
  "loanProvider": "",
  "courseName": "",
  "institutionName": "",
  "loanAmount": 0,
  "interestPaid": 0
}
```

### SECTION 80G (Donations)
**Categories:**
- 100% Deduction: PM CARES Fund, National Defence Fund
- 50% Deduction: Prime Minister's National Relief Fund
- 100% Deduction (Subject to 10% of AGI): Charitable institutions
- 50% Deduction (Subject to 10% of AGI): Other eligible donations

**Input Format:**
```json
{
  "section80G": {
    "total80G": 0,
    "donations": [
      {
        "recipient": "",
        "amount": 0,
        "category": "100%/50%",
        "qualifyingAmount": 0
      }
    ]
  }
}
```

### SECTION 80TTA/80TTB (Interest Income)
- 80TTA: Savings account interest up to ₹10,000 (Non-senior citizens)
- 80TTB: Total interest income up to ₹50,000 (Senior citizens only)

**Input Format:**
```json
{
  "section80TTA": 0,
  "section80TTB": 0,
  "savingsAccountInterest": 0,
  "fixedDepositInterest": 0,
  "recurringDepositInterest": 0
}
```

### SECTION 24 (Home Loan Interest)
- Self-occupied property: ₹2,00,000
- Let-out property: No limit
- Pre-construction interest: Available in 5 equal installments

**Input Format:**
```json
{
  "section24": {
    "interestOnHomeLoan": 0,
    "preConstructionInterest": 0,
    "municipalTaxesPaid": 0
  }
}
```

### SECTION 10(14) (Allowances)
**Exempt Allowances:**
- House Rent Allowance (HRA)
- Leave Travel Allowance (LTA)
- Transport Allowance (for disabled)
- Children Education Allowance
- Hostel Expenditure Allowance
- Uniform Allowance

**Input Format:**
```json
{
  "section10_14": {
    "hraExemption": 0,
    "ltaExemption": 0,
    "transportAllowance": 0,
    "childrenEducationAllowance": 0,
    "hostelAllowance": 0,
    "uniformAllowance": 0
  }
}
```

### OTHER IMPORTANT DEDUCTIONS

#### Section 80CCD(1B) (NPS Additional)
- Additional ₹50,000 for NPS investment

#### Section 80DD (Disability)
- Normal disability: ₹75,000
- Severe disability: ₹1,25,000

#### Section 80DDB (Medical Treatment)
- Senior citizens: ₹1,00,000
- Others: ₹40,000

#### Section 80U (Disability for Self)
- Normal disability: ₹75,000
- Severe disability: ₹1,25,000

#### Section 80GGC (Political Donations)
- 100% deduction for donations to political parties

#### Section 80RRB (Royalty Income)
- Up to ₹3,00,000 for royalty on patents

#### Section 80QQB (Royalty on Books)
- Up to ₹3,00,000 for royalty on books

---

## 💸 TAX PAYMENTS

### TDS (Tax Deducted at Source)
**Sources:**
- Salary TDS
- Interest TDS
- Professional Fees TDS
- Rent TDS
- Commission TDS

**Input Format:**
```json
{
  "tdsPayments": {
    "salaryTDS": 0,
    "interestTDS": 0,
    "professionalTDS": 0,
    "rentTDS": 0,
    "commissionTDS": 0,
    "otherTDS": 0,
    "totalTDS": 0
  }
}
```

### Advance Tax
**Due Dates:**
- 15th June: 15% of total tax
- 15th September: 45% of total tax
- 15th December: 75% of total tax
- 15th March: 100% of total tax

**Input Format:**
```json
{
  "advanceTax": {
    "q1": 0,
    "q2": 0,
    "q3": 0,
    "q4": 0,
    "total": 0
  }
}
```

### Self-Assessment Tax
- Tax paid before filing return
- Calculated based on final income

**Input Format:**
```json
{
  "selfAssessmentTax": 0,
  "paymentDate": "",
  "challanNumber": "",
  "bsrCode": ""
}
```

---

## 📋 CARRY FORWARD LOSSES

### Types of Losses
- **House Property Loss**: Can be set off against any income (₹2,00,000 limit)
- **Business Loss**: Can be carried forward for 8 years
- **Capital Losses**: 
  - Short-term: Can be set off against any capital gains
  - Long-term: Can only be set off against long-term capital gains
- **Speculative Loss**: Can only be set off against speculative income

**Input Format:**
```json
{
  "carryForwardLosses": {
    "housePropertyLoss": 0,
    "businessLoss": 0,
    "shortTermCapitalLoss": 0,
    "longTermCapitalLoss": 0,
    "speculativeLoss": 0,
    "totalLoss": 0
  }
}
```

---

## 🧮 TAX CALCULATION PROCESS

### Steps:
1. **Calculate Gross Total Income** (Sum of all income sources)
2. **Apply Deductions** (Chapter VI-A deductions)
3. **Calculate Net Taxable Income**
4. **Apply Tax Slabs** (Old vs New regime)
5. **Add Surcharge** (if applicable)
6. **Add Health & Education Cess** (4%)
7. **Calculate Total Tax Liability**
8. **Adjust TDS & Advance Tax**
9. **Determine Balance Tax/Refund**

### Tax Slabs (FY 2023-24)

#### Old Regime:
- ₹0 - ₹2,50,000: 0%
- ₹2,50,001 - ₹5,00,000: 5%
- ₹5,00,001 - ₹10,00,000: 20%
- ₹10,00,001+: 30%

#### New Regime:
- ₹0 - ₹3,00,000: 0%
- ₹3,00,001 - ₹6,00,000: 5%
- ₹6,00,001 - ₹9,00,000: 10%
- ₹9,00,001 - ₹12,00,000: 15%
- ₹12,00,001 - ₹15,00,000: 20%
- ₹15,00,001+: 30%

---

## 📤 SUBMISSION FORMAT

### Complete Mock Response Structure:
```json
{
  "personalInfo": { /* Personal details */ },
  "incomeSources": {
    "salary": { /* Salary details */ },
    "interest": { /* Interest income */ },
    "capitalGains": { /* Capital gains */ },
    "houseProperty": { /* Property income */ },
    "crypto": { /* Crypto income */ },
    "other": { /* Other income */ }
  },
  "deductions": {
    "section80C": { /* 80C investments */ },
    "section80D": { /* Health insurance */ },
    "section80E": 0, /* Education loan */\n    "section80G": { /* Donations */ },\n    "section80TTA": 0, /* Savings interest */\n    "section24": { /* Home loan interest */ },\n    "otherDeductions": { /* Other sections */ }\n  },\n  "taxPayments": {\n    "tds": { /* TDS details */ },\n    "advanceTax": { /* Advance tax */ },\n    "selfAssessmentTax": 0\n  },\n  "losses": { /* Carry forward losses */ },\n  "taxCalculation": {\n    "regime": "old/new",\n    "totalIncome": 0,\n    "totalDeductions": 0,\n    "netTaxableIncome": 0,\n    "taxLiability": 0,\n    "cess": 0,\n    "totalTaxLiability": 0,\n    "tdsPaid": 0,\n    "balanceTax": 0,\n    "refund": 0\n  }\n}\n```\n\n---\n\n## ✅ VALIDATION CHECKLIST\n\nBefore submitting mock responses, ensure:\n\n1. **All income sources are realistic**\n2. **Deductions don't exceed prescribed limits**\n3. **TDS amounts are calculated correctly**\n4. **Dates are in proper format (YYYY-MM-DD)**\n5. **PAN numbers are valid format**\n6. **Tax calculations follow current slab rates**\n7. **Carry forward losses are within limits**\n8. **All mandatory fields are filled**\n9. **Amounts are in Indian Rupees**\n10. **Regime selection is optimal**\n\n---\n\n## 📞 SUPPORT\n\nFor any questions regarding mock response input or tax calculation validation, please refer to the Income Tax Department guidelines or consult with a tax professional.\n\n**Document Version**: 1.0\n**Last Updated**: November 2024\n**Applicable for**: FY 2023-24 (AY 2024-25)