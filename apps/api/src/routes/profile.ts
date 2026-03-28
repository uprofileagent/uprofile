import { Router, Request, Response } from 'express';

const router = Router();

// Get agent profile
router.get('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    // TODO: Fetch from database
    res.json({ agentId, created_at: new Date() });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update agent profile
router.put('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    // TODO: Update in database
    res.json({ success: true, agentId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export default router;
