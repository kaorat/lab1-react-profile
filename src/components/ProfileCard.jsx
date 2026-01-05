import { useState } from "react";

function ProfileCard({ name, role, bio, loading = false }) {
  const [skillset, setSkillset] = useState(['JavaScript', 'React', 'Node.js']);
  const [newskills, setNewskills] = useState('');
  const [likes, setLikes] = useState(1000);

  const addskills = () => {
    if (newskills && !skillset.includes(newskills)) {
      setSkillset([...skillset, newskills]);
      setNewskills('');
    }
  };

  // Skeleton loading state
  if (loading) {
    return (
      <div className="profile-card">
        <div className="skeleton skeleton-avatar"></div>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text" style={{ width: '80%', margin: '15px auto' }}></div>
        <div className="skeleton" style={{ height: '40px', marginTop: '20px' }}></div>
        <div className="skeleton skeleton-title" style={{ marginTop: '30px' }}></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <h2>✨ {name}</h2>
      <p><strong>Role:</strong> {role}</p>
      <p>{bio}</p>

      <button onClick={() => setLikes(likes + 1)}>
        💖 Likes: {likes}
      </button>
      
      <div style={{ marginTop: '20px' }}>
        <input 
          type="text" 
          value={newskills} 
          onChange={(e) => setNewskills(e.target.value)} 
          placeholder='add skill' 
        />
        <button onClick={addskills}>➕ Add Skill</button>
        <h3>🎯 Skillset:</h3>
        <ul>
          {skillset.map((skill, index) => (
            <li key={index}>⚡ {skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProfileCard;

