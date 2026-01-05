import { useEffect, useState } from 'react';
import ProfileCard from './components/ProfileCard'
import { useTheme } from './ThemeContext';

function App() {
  const { theme, toggleTheme } = useTheme();
  const [githubData, setGithubData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const username = 'kaorat'; 

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Slow down fetch so the skeleton state is visible
        const delayMs = 1200;
        await new Promise(resolve => setTimeout(resolve, delayMs));

        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (data.message === 'Not Found') {
          throw new Error('GitHub user not found');
        }
        
        setGithubData(data);
      } catch (error) {
        console.error('Error fetching GitHub data:', error);
        setError(error.message || 'Failed to fetch GitHub profile. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <div className="app-container">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
      </button>
      
      <h1>💎 My Team Portfolio</h1>
      
      {error && (
        <div className="error-message">
          <h3>⚠️ Error Loading Profile</h3>
          <p>{error}</p>
          <p>Please check the username or try again later.</p>
        </div>
      )}
      
      {loading && !error && (
        <ProfileCard loading={true} />
      )}
      
      {githubData && !loading && !error && (
        <ProfileCard
          name={githubData.name || githubData.login}
          role="Software Engineer"
          bio={githubData.bio || 'No bio available.'}
          loading={false}
        />
      )}
    </div>
  );
}

export default App;
