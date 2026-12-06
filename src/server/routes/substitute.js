import { Router } from 'express';

const router = Router();
router.post('/', (_req, res) => {
  res.status(501).json({ error: 'Ingredient substitution is not implemented yet.' });
});
export default router;
