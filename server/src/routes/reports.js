import { Router } from 'express';
import auth from '../middleware/auth.js';
import PotholeReport from '../models/PotholeReport.js';
import User from '../models/User.js';

const router = Router();

// Create a pothole report (authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const { imageData, latitude, longitude } = req.body || {};
    if (!imageData || typeof latitude !== 'number' || typeof longitude !== 'number') {
      return res.status(400).json({ error: 'imageData, latitude and longitude are required.' });
    }

    const user = await User.findById(req.user.id).lean();
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const doc = await PotholeReport.create({
      userId: user._id,
      userName: user.name,
      latitude,
      longitude,
      imageData,
    });

    res.status(201).json({ id: doc._id });
  } catch (err) {
    console.error('Report create error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
