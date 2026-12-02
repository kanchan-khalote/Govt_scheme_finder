import { answerQuestion } from '../rag/answer.js';
import Scheme from '../models/Scheme.js';
import User from '../models/userModel.js';
import { findMatchingSchemes } from '../services/eligibility.js';

const PERSONAL_EN = /\b(my|for me|am i|can i|eligible|eligibility|matching|match|qualify)\b/i;
const PERSONAL_HI = /\b(meri|mere|mujhe|mera)\b|मेरी|मेरे|मुझे|मेरा|योग्य|पात्र/i;

const isPersonal = (q) => PERSONAL_EN.test(q) || PERSONAL_HI.test(q);

const show = (v) => (v === undefined || v === null || v === '' ? 'not given' : v);

const describeMatches = (profile, results, total) => {
  const lines = results.map((r) => {
    let line = `- ${r.scheme.name}: ${r.status}`;
    if (r.note) line += ` (note: ${r.note})`;
    if (r.unknown.length) {
      line += ` (missing profile info: ${r.unknown.map((u) => u.replace('Add your ', '')).join(', ')})`;
    }
    return line;
  });

  return [
    `Profile: age ${show(profile.age)}, gender ${show(profile.gender)}, state ${show(profile.state)}, ` +
      `annual family income ${show(profile.annualIncome)}, category ${show(profile.category)}, occupation ${show(profile.occupation)}`,
    `Schemes matched: ${results.length} of ${total}`,
    results.length ? lines.join('\n') : 'No scheme matched this profile.',
    'Schemes not listed above did not match the profile.',
  ].join('\n');
};

export const askQuestion = async (req, res, next) => {
  try {
    const question = (req.body.question || '').trim();

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }
    if (question.length > 500) {
      return res.status(400).json({ message: 'Question is too long (max 500 characters)' });
    }

    let personal = null;
    if (isPersonal(question)) {
      const [user, schemes] = await Promise.all([
        User.findById(req.user.id).lean(),
        Scheme.find().lean(),
      ]);
      const profile = user?.profile || {};
      const results = findMatchingSchemes(profile, schemes);
      personal = { text: describeMatches(profile, results, schemes.length) };
    }

    const result = await answerQuestion(question, personal);

    res.json({
      ...result,
      disclaimer:
        'Ye jaankaari official sites ke snapshot par based hai. Apply karne se pehle official site par confirm karein.',
    });
  } catch (err) {
    next(err);
  }
};