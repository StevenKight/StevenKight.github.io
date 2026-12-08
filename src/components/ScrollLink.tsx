function ScrollLink({ title }: { title: string }) {
    return (
        <a className='scroll-link animated-link' style={{ width: 'fit-content' }} href={`#${title}`}>
            <h2 style={{ marginBottom: 0 }}>
                {title}
            </h2>
        </a>
    );
}

export default ScrollLink;
