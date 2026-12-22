import { useEffect, useState } from 'react';
import { GitFork, Star } from 'lucide-react';
import { github } from '../data/portfolio';

export default function RepoStats({ project }) {
  const [stats, setStats] = useState(project.githubStats);
  useEffect(() => {
    const request = new AbortController();
    const repo = new URL(github).pathname + '/' + project.repo;
    fetch('https://api.github.com/repos' + repo, { signal: request.signal, referrerPolicy: 'no-referrer' })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (Number.isInteger(data?.stargazers_count) && Number.isInteger(data?.forks_count)) {
          setStats({ stars: data.stargazers_count, forks: data.forks_count });
        }
      })
      .catch(() => { /* Keep the verified counts when GitHub is unavailable. */ });
    return () => request.abort();
  }, [project.repo]);

  return <span className="repo-stats">
    <span><Star aria-hidden="true" />{stats.stars} stars</span>
    <span><GitFork aria-hidden="true" />{stats.forks} forks</span>
  </span>;
}
