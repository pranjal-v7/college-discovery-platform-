import { Router } from 'express';
import * as collegeController from '../controllers/collegeController';
import { authenticateToken } from '../middlewares/authMiddleware';

const router = Router();

// Public listing
router.get('/', collegeController.getColleges);

// Authenticated lists (must be placed before details route parameter matching)
router.get('/saved', authenticateToken as any, collegeController.getSavedColleges);

// Details
router.get('/:id', collegeController.getCollegeDetails);

// Saving / unsaving colleges
router.post('/:id/save', authenticateToken as any, collegeController.saveCollege);
router.delete('/:id/unsave', authenticateToken as any, collegeController.unsaveCollege);

export default router;
