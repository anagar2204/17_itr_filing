import express from 'express';
import {
  createMockData,
  getMockData,
  updateMockData,
  deleteMockData,
  getAllMockData
} from '../controllers/mockDataController';

const router = express.Router();

// Create or update mock data
router.post('/mock-data', createMockData);

// Get mock data by user ID
router.get('/mock-data/:userId', getMockData);

// Update mock data
router.put('/mock-data/:userId', updateMockData);

// Delete mock data
router.delete('/mock-data/:userId', deleteMockData);

// Get all mock data (admin endpoint)
router.get('/mock-data', getAllMockData);

export default router;