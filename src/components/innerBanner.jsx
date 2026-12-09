const InnerBanner = ({
    backgroundImage,
    eyebrow,
    title,
    highlightedText,
    description,
    buttons = [],
}) => {
    return (
        <section
            className="inner-banner"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="container">
                <div className="row">
                    <div className="col-md-7 inner-banner-content ">
                        {eyebrow && (
                            <h3 className="inner-banner-eyebrow">
                                <span>{eyebrow}</span>
                            </h3>
                        )}
                        {title && (
                            <h1>
                                {title} <br/>
                                {highlightedText && <span>{highlightedText}</span>}
                            </h1>
                        )}
                        {Array.isArray(description)
                            ? description.map((paragraph) => (
                                <p className="inner-banner-text" key={paragraph}>
                                    {paragraph}
                                </p>
                            ))
                            : description && <p className="inner-banner-text">{description}</p>}
                        {buttons.length > 0 && (
                            <div className="inner-banner-actions">
                                {buttons.map((button) => (
                                    <a
                                        key={`${button.label}-${button.href}`}
                                        href={button.href}
                                        className="designBtn"
                                    >
                                        {button.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InnerBanner;
