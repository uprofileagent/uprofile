import { Router, Request, Response } from 'express';

const router = Router();

// Get memory entries
router.get('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    // TODO: Fetch from database
    res.json({ agentId, memories: [] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch memories' });
  }
});

// Add memory entry
router.post('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    const { type, data } = req.body;
    // TODO: Store in database
    res.json({ success: true, type, data });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add memory' });
  }
});

export default router;
