import Question from '../models/Question.js';

const validateQuestion = ({ title, url, pattern, difficulty }) => {
  if (!title || !url || !pattern || !difficulty) return 'Title, URL, pattern, and difficulty are required.';
  try { new URL(url); } catch { return 'Please enter a valid question URL.'; }
  if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) return 'Difficulty must be Easy, Medium, or Hard.';
  return null;
};

// Only copy fields a user is allowed to change. In particular, ownership always
// comes from the JWT, never from data sent by the browser.
const questionData = ({ title, url, pattern, difficulty, notes, tags }) => ({
  title,
  url,
  pattern,
  difficulty,
  notes: notes || '',
  tags: Array.isArray(tags) ? tags : []
});

export const createQuestion = async (req, res) => {
  try {
    const error = validateQuestion(req.body);
    if (error) return res.status(400).json({ message: error });
    const question = await Question.create({ ...questionData(req.body), user: req.user._id });
    res.status(201).json(question);
  } catch (error) { res.status(500).json({ message: 'Could not save the question.' }); }
};

export const getQuestions = async (req, res) => {
  try { res.json(await Question.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: 'Could not fetch questions.' }); }
};

export const getQuestion = async (req, res) => {
  try {
    const question = await Question.findOne({ _id: req.params.id, user: req.user._id });
    if (!question) return res.status(404).json({ message: 'Question not found.' });
    res.json(question);
  } catch (error) { res.status(404).json({ message: 'Question not found.' }); }
};

export const updateQuestion = async (req, res) => {
  try {
    const error = validateQuestion(req.body);
    if (error) return res.status(400).json({ message: error });
    const question = await Question.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      questionData(req.body),
      { new: true, runValidators: true }
    );
    if (!question) return res.status(404).json({ message: 'Question not found.' });
    res.json(question);
  } catch (error) { res.status(500).json({ message: 'Could not update the question.' }); }
};

export const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!question) return res.status(404).json({ message: 'Question not found.' });
    res.json({ message: 'Question deleted successfully.' });
  } catch (error) { res.status(404).json({ message: 'Question not found.' }); }
};
