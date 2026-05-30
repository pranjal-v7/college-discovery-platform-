import { Request, Response } from 'express';
import * as authService from '../services/authService';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email and password must be strings' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    const user = await authService.registerUser(email, password);
    return res.status(201).json({
      message: 'User registered successfully',
      user
    });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const { user, token } = await authService.loginUser(email, password);
    return res.status(200).json({
      message: 'Login successful',
      user,
      token
    });
  } catch (error: any) {
    return res.status(401).json({ error: error.message || 'Authentication failed' });
  }
};
