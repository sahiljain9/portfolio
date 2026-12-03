import { useEffect, useState } from "react";
import {
  Code2,
  Star,
  GitFork,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

import { portfolioConfig } from "../../data/portfolioConfig";

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
}

export default function GitHubDashboard() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const base = "https://api.github.com/users/" +
      portfolioConfig.githubUsername;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const [profileResponse, repoResponse] = await Promise.all([
          fetch(base, { signal: controller.signal }),
          fetch(base + "/repos?sort=updated&per_page=100", {
            signal: controller.signal,
          }),
        ]);

        if (!profileResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub data is temporarily unavailable.");
        }

        const [profileData, repoData] = await Promise.all([
          profileResponse.json(),
          repoResponse.json(),
        ]);

        if (!controller.signal.aborted) {
          setProfile(profileData);
          setRepos(repoData);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Live GitHub data could not be loaded. Please try again or visit GitHub directly.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [attempt]);

  const visible = repos.filter((repo) =>
    (repo.name + " " + (repo.language ?? "") + " " +
      (repo.description ?? ""))
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="career-section">
      <div className="module-feature">
        <div className="career-icon-box">
          <Code2 size={35} />
        </div>

        <div>
          <p className="career-eyebrow">Developer profile</p>
          <h2>@{portfolioConfig.githubUsername}</h2>

          <p className="career-description">
            Explore my public repositories and development work.
          </p>

          <a
            href={portfolioConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="career-text-link"
          >
            Visit GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {loading && (
        <p className="module-notice" role="status">
          Loading public GitHub data...
        </p>
      )}

      {error && (
        <div className="module-notice" role="status">
          <p>{error}</p>

          <button
            className="career-secondary-button"
            onClick={() => setAttempt((value) => value + 1)}
          >
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      {profile && (
        <div className="module-stats">
          {[
            ["Public repositories", profile.public_repos],
            ["Followers", profile.followers],
            ["Following", profile.following],
          ].map(([label, value]) => (
            <div className="module-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}

      <h2 className="career-section-title">Repositories.</h2>

      <input
        className="module-input"
        type="search"
        placeholder="Search repositories or languages..."
        aria-label="Search repositories"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p className="module-count">
        {visible.length} loaded repositories
      </p>

      <div className="module-grid">
        {visible.map((repo) => (
          <article className="module-card" key={repo.id}>
            <div className="career-icon-box">
              <Code2 size={27} />
            </div>

            <h3>{repo.name}</h3>

            <p className="career-description">
              {repo.description || "Public GitHub repository."}
            </p>

            <div className="career-tags">
              {repo.language && <span>{repo.language}</span>}
              {repo.fork && <span>Fork</span>}
              <span><Star size={14} /> {repo.stargazers_count}</span>
              <span><GitFork size={14} /> {repo.forks_count}</span>
            </div>

            <a
              className="career-text-link"
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View repository <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </div>

      {!loading && !error && visible.length === 0 && (
        <p className="module-notice">No matching repositories.</p>
      )}

      <p className="module-count">
        Public GitHub API. Up to 100 recently updated repositories.
      </p>
    </section>
  );
}
