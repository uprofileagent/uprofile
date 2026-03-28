import { Router, Request, Response } from 'express';

const router = Router();

// Get context state
router.get('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    // TODO: Fetch from database
    res.json({ agentId, context: {} });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch context' });
  }
});

// Set context value
router.post('/:agentId', async (req: Request, res: Response) => {
  try {
    const { agentId } = req.params;
    const { key, value } = req.body;
    // TODO: Store in database
    res.json({ success: true, key, value });
  } catch (error) {
    res.status(500).json({ error: 'Failed to set context' });
  }
});

export default router;
