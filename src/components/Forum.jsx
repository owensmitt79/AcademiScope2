import { useState, useEffect } from 'react';
import { getForumPosts, addForumPost, formatForumDate } from '../utils/forum';
import { FormField, FormSuccess } from './FormField';

export default function Forum({ showForm = true }) {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('Statistics');
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setPosts(getForumPosts());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setError('Please enter your research question.');
      return;
    }
    setError('');
    addForumPost(question, category);
    setPosts(getForumPosts());
    setQuestion('');
    setSuccess('Question posted anonymously.');
    setTimeout(() => setSuccess(''), 5000);
  };

  return (
    <div className="forum-container">
      {posts.length === 0 ? (
        <p className="text-center">No questions yet. Be the first to post!</p>
      ) : (
        posts.map((p) => (
          <article key={p.id} className="forum-post">
            <div className="forum-post-meta">
              <span className="forum-post-author">{p.author}</span>
              <span>
                {p.category} · {formatForumDate(p.date)}
              </span>
            </div>
            <p>{p.question}</p>
          </article>
        ))
      )}
      {showForm && (
        <div className="form-section mt-2">
          <h3>Ask a Question</h3>
          <form onSubmit={handleSubmit}>
            <FormField label="Category" name="category">
              <select
                id="forum-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Statistics">Statistics</option>
                <option value="Methodology">Methodology</option>
                <option value="Literature Review">Literature Review</option>
                <option value="Software">Software</option>
                <option value="General">General</option>
              </select>
            </FormField>
            <FormField label="Your question" name="question" required error={error}>
              <textarea
                id="forum-question"
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="No names or identifying details, please."
              />
            </FormField>
            <button type="submit" className="btn btn-navy">
              Post Anonymously
            </button>
            <FormSuccess message={success} />
          </form>
        </div>
      )}
    </div>
  );
}
