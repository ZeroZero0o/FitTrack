const Button = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    disabled = false,
    size = 'medium',
}) => {
    const buttonClasses = `btn btn--${variant} btn--${size}`;

    return (
        <button
        className={buttonClasses}
        type={type}
        onClick={onClick}
        disabled={disabled}
        >
        {children}
        </button>
    );
};

export default Button;
