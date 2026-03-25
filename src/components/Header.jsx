import logoSmall from '../assets/logo-small.svg';

const Header = ({ personalBest }) => (
  <header className="header">
    <div className="logo">
      <div className="logo-icon">
        <img src={logoSmall} alt="Typing Speed Test Logo" className="logo-img" />
      </div>
      <div className="logo-text">
        <h1>Typing Speed Test</h1>
        <p>Type as fast as you can in 60 seconds</p>
      </div>
    </div>
    <div className="personal-best">
      <span>🏆</span>
      <span className="pb-text">Personal best:</span>
      <span className="pb-value">{personalBest ? `${personalBest} WPM` : '-- WPM'}</span>
    </div>
  </header>
)

export default Header