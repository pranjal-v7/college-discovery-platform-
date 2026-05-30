import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';
import * as collegeService from '../services/collegeService';

export const getColleges = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { search, location, maxFees, minRating, page, limit } = req.query;

    const filters = {
      search: search ? String(search) : undefined,
      location: location ? String(location) : undefined,
      maxFees: maxFees ? Number(maxFees) : undefined,
      minRating: minRating ? Number(minRating) : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined
    };

    const result = await collegeService.getAllColleges(filters);
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch colleges' });
  }
};

export const getCollegeDetails = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const college = await collegeService.getCollegeById(id);

    if (!college) {
      return res.status(404).json({ error: 'College not found' });
    }

    return res.status(200).json(college);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch college details' });
  }
};

export const saveCollege = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id: collegeId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized user credentials' });
    }

    const savedRecord = await collegeService.saveCollege(userId, collegeId);
    return res.status(200).json({
      message: 'College saved to profile successfully',
      saved: savedRecord
    });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Failed to save college' });
  }
};

export const unsaveCollege = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id: collegeId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized user credentials' });
    }

    await collegeService.unsaveCollege(userId, collegeId);
    return res.status(200).json({
      message: 'College removed from saved list'
    });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Failed to unsave college' });
  }
};

export const getSavedColleges = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized user credentials' });
    }

    const colleges = await collegeService.getSavedColleges(userId);
    return res.status(200).json({ colleges });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to retrieve saved colleges' });
  }
};
