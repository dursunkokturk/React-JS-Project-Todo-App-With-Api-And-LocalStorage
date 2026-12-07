import LightMobile from '../assets/img/light-theme-mobile-background.png';
import LightDesktop from '../assets/img/light-theme-desktop-background.png';
import DarkMobile from '../assets/img/dark-theme-mobile-background.png';
import DarkDesktop from '../assets/img/dark-theme-desktop-background.png';
import SwitchToDark from '../assets/img/switching-light-theme-dark-theme.png';
import SwitchToLight from '../assets/img/switching-dark-theme-light-theme.png';

export default function Header({ darkTheme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="title-and-switch">
        <h1>TODO</h1>
        <img
          src={darkTheme ? SwitchToLight : SwitchToDark}
          onClick={onToggleTheme}
          alt=""
        />
      </div>
      <img
        src={darkTheme ? DarkMobile : LightMobile}
        className="light-theme-mobile-background"
        alt=""
      />
      <img
        src={darkTheme ? DarkDesktop : LightDesktop}
        className="light-theme-desktop-background"
        alt=""
      />
    </header>
  );
}