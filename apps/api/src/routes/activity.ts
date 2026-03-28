import { Router, Request, Response } from 'express';

const router = Router();

// Get activity log
router.get('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    const limit = req.query.limit || 50;
    // TODO: Fetch from database
    res.json({ agentId, activities: [], limit });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

// Record activity
router.post('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    const { action, details } = req.body;
    // TODO: Store in database
    res.json({ success: true, agentId, action });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record activity' });
  }
});

export default router;
