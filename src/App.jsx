import ProfileCard from './components/ProfileCard'
// import './App.css'

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>My Team Portfolio</h1>
      <ProfileCard
        name="John Doe"
        role="Software Engineer"
        bio="I love coding and building cool applications."
      />
    </div>
  );
}

export default App;
