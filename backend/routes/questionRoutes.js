import express from 'express';
import { createQuestion, deleteQuestion, getQuestion, getQuestions, updateQuestion } from '../controllers/questionController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);
router.route('/').post(createQuestion).get(getQuestions);
router.route('/:id').get(getQuestion).put(updateQuestion).delete(deleteQuestion);
export default router;

