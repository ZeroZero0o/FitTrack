const Card = ({
    title,
    children,
    className = '',
    icon = null,
}) => {
    return (
        <article className={`card ${className}`}>
        {icon && <div className="card__icon">{icon}</div>}
        {title && <h3 className="card__title">{title}</h3>}
        <div className="card__content">{children}</div>
        </article>
    );
};

export default Card;
