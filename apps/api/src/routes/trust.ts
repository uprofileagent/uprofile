import { Router, Request, Response } from 'express';

const router = Router();

// Get trust score
router.get('/:agentId/:serviceName', async (req: Request, res: Response) => {
  try {
    const { agentId, serviceName } = req.params;
    // TODO: Calculate from database
    res.json({ agentId, serviceName, score: 0.85 });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trust score' });
  }
});

// Update trust score
router.post('/:agentId/:serviceName', async (req: Request, res: Response) => {
  try {
    const { agentId, serviceName } = req.params;
    const { score } = req.body;
    // TODO: Store in database
    res.json({ success: true, agentId, serviceName, score });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update trust score' });
  }
});

export default router;
