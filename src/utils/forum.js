const FORUM_KEY = 'academiscope_forum_posts';

export function getDefaultForumPosts() {
  return [
    {
      id: 1,
      author: 'Researcher_A7K2',
      category: 'Statistics',
      question: 'When should I use a Mann-Whitney U test instead of an independent t-test?',
      date: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 2,
      author: 'Researcher_M9P1',
      category: 'Methodology',
      question: 'How many participants do I need for a mediation analysis with three latent variables?',
      date: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: 3,
      author: 'Researcher_T3X8',
      category: 'Literature Review',
      question: 'What is the difference between a scoping review and a systematic review?',
      date: new Date(Date.now() - 86400000 * 7).toISOString(),
    },
  ];
}

export function getForumPosts() {
  try {
    const raw = localStorage.getItem(FORUM_KEY);
    return raw ? JSON.parse(raw) : getDefaultForumPosts();
  } catch {
    return getDefaultForumPosts();
  }
}

export function saveForumPosts(posts) {
  localStorage.setItem(FORUM_KEY, JSON.stringify(posts.slice(0, 50)));
}

export function addForumPost(question, category = 'General') {
  const posts = getForumPosts();
  const anonId = 'Researcher_' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const newPost = {
    id: Date.now(),
    author: anonId,
    category,
    question: question.trim(),
    date: new Date().toISOString(),
  };
  posts.unshift(newPost);
  saveForumPosts(posts);
  return newPost;
}

export function formatForumDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
