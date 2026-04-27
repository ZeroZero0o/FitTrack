const Header = ({ title, subtitle, onSearch }) => {
    return (
        <header className="header">
        <div className="header__container">
        <div className="header__logo">
        <span className="header__logo-icon">💪</span>
        <div>
        <h1 className="header__title">{title}</h1>
        {subtitle && <p className="header__subtitle">{subtitle}</p>}
        </div>
        </div>

        {onSearch && (
            <div className="header__search">
            <input
            type="text"
            placeholder="Поиск тренировок..."
            onChange={(e) => onSearch(e.target.value)}
            className="header__search-input"
            />
            </div>
        )}
        </div>
        </header>
    );
};

export default Header;
