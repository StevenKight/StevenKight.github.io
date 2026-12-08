import { LINKS } from '../links';

import './styles/SocialIcons.css';

function SocialIcons() {
    return (
        <div className='social-icons'>
            <a href={LINKS.github} target='_blank' rel="noopener noreferrer" title='GitHub'>
                <img src='/assets/images/social-icons/github.svg' alt='GitHub Logo' />
            </a>
            <a href={LINKS.linkedin} target='_blank' rel="noopener noreferrer" title='LinkedIn'>
                <img src='/assets/images/social-icons/linkedin.svg' alt='LinkedIn Logo' />
            </a>
            <a href={LINKS.resume} download title='Resume'>
                <img src='/assets/images/social-icons/download-svgrepo-com.svg' alt='Download Icon' />
            </a>
        </div>
    );
}

export default SocialIcons;
