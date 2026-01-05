import { useEffect,useState } from 'react';
import ProfileCard from './components/ProfileCard'
// import './App.css'

function App() {
  const [githubData, setGithubData] = useState(null);
  const username = 'kaorat'; 
  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then(response => response.json())
      .then(data => setGithubData(data))
      .catch(error => console.error('Error fetching GitHub data:', error));
  }, []);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>My Team Portfolio</h1>
      {githubData ? (
        <ProfileCard
          name= {githubData.name || githubData.login}
          role="Software Engineer"
          bio={githubData.bio || 'No bio available.'}
        />
      ) : (
        <p>Loading GitHub data...</p>
      )
      }
      
    </div>
  );
}

export default App;
