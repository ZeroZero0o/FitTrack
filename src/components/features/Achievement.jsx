import Card from '../ui/Card';

const Achievement = ({
    achievements = [],
    onClaimReward,
}) => {
    const getRarityColor = (rarity) => {
        const colors = {
            common: '#95a5a6',
            rare: '#3498db',
            epic: '#9b59b6',
            legendary: '#f39c12',
        };
        return colors[rarity] || '#95a5a6';
    };

    const getRarityIcon = (rarity) => {
        const icons = {
            common: '🟤',
            rare: '🔵',
            epic: '🟣',
            legendary: '🟡',
        };
        return icons[rarity] || '⭐';
    };

    return (
        <Card title="🏆 Мои достижения" className="achievements">
        <div className="achievements__grid">
        {achievements.map((achievement, index) => (
            <div
            key={index}
            className={`achievement ${achievement.unlocked ? 'unlocked' : 'locked'}`}
            >
            <div
            className="achievement__icon"
            style={{ backgroundColor: getRarityColor(achievement.rarity) }}
            >
            {achievement.icon || getRarityIcon(achievement.rarity)}
            </div>
            <div className="achievement__info">
            <h4>{achievement.title}</h4>
            <p>{achievement.description}</p>
            <div className="achievement__meta">
            <span className="achievement__xp">+{achievement.xp} XP</span>
            {!achievement.unlocked && (
                <span className="achievement__requirement">
                📋 {achievement.currentValue || 0}/{achievement.requirement} {achievement.unit}
                </span>
            )}
            </div>
            {!achievement.unlocked && achievement.progress !== undefined && (
                <div className="achievement__progress-bar">
                <div
                className="achievement__progress-fill"
                style={{ width: `${achievement.progress}%` }}
                />
                </div>
            )}
            </div>
            {achievement.unlocked && (
                <div className="achievement__badge">✓ Получено</div>
            )}
            </div>
        ))}
        </div>
        </Card>
    );
};

export default Achievement;
