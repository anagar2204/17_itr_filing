import { Request, Response } from 'express';
import { logger } from '../utils/logger';

// Mock data storage (in-memory for now, can be moved to database later)
const mockDataStore = new Map<string, any>();

// Calculate tax based on old regime
function calculateTaxOldRegime(taxableIncome: number): number {
  let tax = 0;
  
  if (taxableIncome <= 250000) {
    tax = 0;
  } else if (taxableIncome <= 500000) {
    tax = (taxableIncome - 250000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 12500 + (taxableIncome - 500000) * 0.2;
  } else {
    tax = 112500 + (taxableIncome - 1000000) * 0.3;
  }
  
  // Add cess
  const cess = tax * 0.04;
  return tax + cess;
}

// Calculate tax based on new regime
function calculateTaxNewRegime(taxableIncome: number): number {
  let tax = 0;
  
  if (taxableIncome <= 300000) {
    tax = 0;
  } else if (taxableIncome <= 600000) {
    tax = (taxableIncome - 300000) * 0.05;
  } else if (taxableIncome <= 900000) {
    tax = 15000 + (taxableIncome - 600000) * 0.1;
  } else if (taxableIncome <= 1200000) {
    tax = 45000 + (taxableIncome - 900000) * 0.15;
  } else if (taxableIncome <= 1500000) {
    tax = 90000 + (taxableIncome - 1200000) * 0.2;
  } else {
    tax = 150000 + (taxableIncome - 1500000) * 0.3;
  }
  
  // Add cess
  const cess = tax * 0.04;
  return tax + cess;
}

// Calculate total income
function calculateTotalIncome(data: any): number {
  let totalIncome = 0;
  
  // Salary income
  if (data.incomeSources?.salary) {
    totalIncome += data.incomeSources.salary.netSalary || 0;
  }
  
  // Interest income
  if (data.incomeSources?.interest) {
    totalIncome += data.incomeSources.interest.totalInterest || 0;
  }
  
  // Capital gains
  if (data.incomeSources?.capitalGains) {
    totalIncome += data.incomeSources.capitalGains.totalCapitalGains || 0;
  }
  
  // House property
  if (data.incomeSources?.houseProperty) {
    totalIncome += data.incomeSources.houseProperty.totalIncome || 0;
  }
  
  // Crypto income
  if (data.incomeSources?.crypto) {
    totalIncome += data.incomeSources.crypto.totalCryptoIncome || 0;
  }
  
  // Other income
  if (data.incomeSources?.other) {
    totalIncome += data.incomeSources.other.totalOtherIncome || 0;
  }
  
  return totalIncome;
}

// Calculate total deductions
function calculateTotalDeductions(data: any): number {
  let totalDeductions = 0;
  
  // Section 80C
  if (data.taxSavings?.section80C) {
    totalDeductions += Math.min(data.taxSavings.section80C.total80C || 0, 150000);
  }
  
  // Section 80D
  if (data.taxSavings?.section80D) {
    totalDeductions += data.taxSavings.section80D.total80D || 0;
  }
  
  // Section 80E
  if (data.taxSavings?.section80E) {
    totalDeductions += data.taxSavings.section80E.principalAmount || 0;
  }
  
  // Section 80G
  if (data.taxSavings?.section80G) {
    totalDeductions += data.taxSavings.section80G.donations || 0;
  }
  
  // Section 80TTA
  if (data.taxSavings?.section80TTA) {
    totalDeductions += Math.min(data.taxSavings.section80TTA.savingsInterest || 0, 10000);
  }
  
  // Section 80TTB
  if (data.taxSavings?.section80TTB) {
    totalDeductions += Math.min(data.taxSavings.section80TTB.interestIncome || 0, 50000);
  }
  
  return totalDeductions;
}

// Create or update mock data
export const createMockData = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, personalInfo, incomeSources, taxSavings } = req.body;
    
    // Validate required fields
    if (!userId) {
      res.status(400).json({ error: 'User ID is required' });
      return;
    }
    
    // Calculate totals
    const totalIncome = calculateTotalIncome({ incomeSources });
    const totalDeductions = calculateTotalDeductions({ taxSavings });
    const taxableIncome = Math.max(totalIncome - totalDeductions, 0);
    
    // Calculate tax under both regimes
    const taxLiabilityOld = calculateTaxOldRegime(taxableIncome);
    const taxLiabilityNew = calculateTaxNewRegime(totalIncome); // New regime doesn't allow most deductions
    
    // Calculate total taxes paid
    const totalTaxesPaid = 
      (taxSavings?.taxPayments?.tds?.totalTds || 0) +
      (taxSavings?.taxPayments?.advanceTax?.totalAdvanceTax || 0) +
      (taxSavings?.taxPayments?.selfAssessmentTax || 0);
    
    // Determine tax payable or refund
    const taxPayable = Math.max(taxLiabilityOld - totalTaxesPaid, 0);
    const refund = Math.max(totalTaxesPaid - taxLiabilityOld, 0);
    
    const mockData = {
      userId,
      personalInfo: personalInfo || {},
      incomeSources: incomeSources || {},
      taxSavings: taxSavings || {},
      calculations: {
        totalIncome,
        totalDeductions,
        taxableIncome,
        taxLiabilityOld,
        taxLiabilityNew,
        taxPayable,
        refund
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Store in memory (replace with database later)
    mockDataStore.set(userId, mockData);
    
    logger.info(`Mock data created/updated for user: ${userId}`);
    
    res.status(201).json({
      success: true,
      message: 'Mock data saved successfully',
      data: mockData,
      calculations: {
        totalIncome,
        totalDeductions,
        taxableIncome,
        taxLiabilityOld,
        taxLiabilityNew,
        taxPayable,
        refund
      }
    });
    
  } catch (error) {
    logger.error('Error saving mock data:', error);
    res.status(500).json({ error: 'Failed to save mock data' });
  }
};

// Get mock data by user ID
export const getMockData = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      res.status(400).json({ error: 'User ID is required' });
      return;
    }
    
    const mockData = mockDataStore.get(userId);
    
    if (!mockData) {
      res.status(404).json({ error: 'Mock data not found' });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: mockData
    });
    
  } catch (error) {
    logger.error('Error fetching mock data:', error);
    res.status(500).json({ error: 'Failed to fetch mock data' });
  }
};

// Update mock data
export const updateMockData = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const updates = req.body;
    
    if (!userId) {
      res.status(400).json({ error: 'User ID is required' });
      return;
    }
    
    const existingData = mockDataStore.get(userId);
    if (!existingData) {
      res.status(404).json({ error: 'Mock data not found' });
      return;
    }
    
    // Recalculate if income or deductions changed
    if (updates.incomeSources || updates.taxSavings) {
      const totalIncome = calculateTotalIncome(updates);
      const totalDeductions = calculateTotalDeductions(updates);
      const taxableIncome = Math.max(totalIncome - totalDeductions, 0);
      
      const taxLiabilityOld = calculateTaxOldRegime(taxableIncome);
      const taxLiabilityNew = calculateTaxNewRegime(totalIncome);
      
      const totalTaxesPaid = 
        (updates.taxSavings?.taxPayments?.tds?.totalTds || 0) +
        (updates.taxSavings?.taxPayments?.advanceTax?.totalAdvanceTax || 0) +
        (updates.taxSavings?.taxPayments?.selfAssessmentTax || 0);
      
      const taxPayable = Math.max(taxLiabilityOld - totalTaxesPaid, 0);
      const refund = Math.max(totalTaxesPaid - taxLiabilityOld, 0);
      
      updates.calculations = {
        totalIncome,
        totalDeductions,
        taxableIncome,
        taxLiabilityOld,
        taxLiabilityNew,
        taxPayable,
        refund
      };
    }
    
    updates.updatedAt = new Date();
    
    const updatedData = { ...existingData, ...updates };
    mockDataStore.set(userId, updatedData);
    
    logger.info(`Mock data updated for user: ${userId}`);
    
    res.status(200).json({
      success: true,
      message: 'Mock data updated successfully',
      data: updatedData
    });
    
  } catch (error) {
    logger.error('Error updating mock data:', error);
    res.status(500).json({ error: 'Failed to update mock data' });
  }
};

// Delete mock data
export const deleteMockData = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      res.status(400).json({ error: 'User ID is required' });
      return;
    }
    
    const deleted = mockDataStore.delete(userId);
    
    if (!deleted) {
      res.status(404).json({ error: 'Mock data not found' });
      return;
    }
    
    logger.info(`Mock data deleted for user: ${userId}`);
    
    res.status(200).json({
      success: true,
      message: 'Mock data deleted successfully'
    });
    
  } catch (error) {
    logger.error('Error deleting mock data:', error);
    res.status(500).json({ error: 'Failed to delete mock data' });
  }
};

// Get all mock data (admin endpoint)
export const getAllMockData = async (req: Request, res: Response): Promise<void> => {
  try {
    const mockDataList = Array.from(mockDataStore.entries()).map(([userId, data]) => ({
      userId,
      name: data.personalInfo?.name || '',
      pan: data.personalInfo?.pan || '',
      totalIncome: data.calculations?.totalIncome || 0,
      taxPayable: data.calculations?.taxPayable || 0,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt
    }));
    
    res.status(200).json({
      success: true,
      data: mockDataList,
      count: mockDataList.length
    });
    
  } catch (error) {
    logger.error('Error fetching all mock data:', error);
    res.status(500).json({ error: 'Failed to fetch mock data' });
  }
};