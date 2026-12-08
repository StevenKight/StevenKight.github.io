import SocialIcons from './SocialIcons';
import ScrollLink from './ScrollLink';
import useIsScrolled from '../hooks/useIsScrolled';

import './styles/NavBar.css';

function NavBar() {
    const isScrolled = useIsScrolled();

    return (
        <div className={`navbar ${isScrolled ? 'border' : ''}`}>
            <h2>Steven Kight</h2>
            <div id='pages'>
                <ScrollLink title="Home" />
                <ScrollLink title="About" />
                <ScrollLink title="Skills" />
                <ScrollLink title="Projects" />
                <ScrollLink title="Contact" />
            </div>
            <SocialIcons />
        </div>
    );
}

export default NavBar;
