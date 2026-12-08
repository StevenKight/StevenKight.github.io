import { useSyncExternalStore } from 'react';

import SocialIcons from './SocialIcons';

import './styles/Footer.css';

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// null on the server and during hydration, so no mismatch; the real year renders right after
const getServerYear = () => null;

function Footer() {
    const year = useSyncExternalStore(subscribe, getYear, getServerYear);

    return (
        <div id='footer'>
            <p>
                Copyright &copy; {year} Steven Kight. All rights reserved.
            </p>
            <SocialIcons />
        </div>
    );
}

export default Footer;
