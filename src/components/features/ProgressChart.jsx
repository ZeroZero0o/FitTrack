import Card from '../ui/Card';

const ProgressChart = ({
    weeklyData = [],
    title = 'Прогресс за неделю',
}) => {
    const maxValue = Math.max(...weeklyData.map(d => d.value), 100);

    return (
        <Card title={title} className="progress-chart">
        <div className="chart__container">
        {weeklyData.map((item, index) => (
            <div key={index} className="chart__bar-wrapper">
            <div className="chart__bar-label">{item.day}</div>
            <div className="chart__bar-container">
            <div
            className="chart__bar"
            style={{
                height: `${(item.value / maxValue) * 100}%`,
                                          backgroundColor: item.color || '#3498db',
            }}
            >
            <span className="chart__bar-value">{item.value}</span>
            </div>
            </div>
            </div>
        ))}
        </div>
        {weeklyData.length > 0 && (
            <div className="chart__total">
            <p>📊 Всего за неделю: {weeklyData.reduce((sum, d) => sum + d.value, 0)} мин</p>
            <p>🏆 Лучший день: {
                weeklyData.reduce((best, d) => d.value > best.value ? d : best, weeklyData[0])
                ?.day || '-'
            }</p>
            </div>
        )}
        </Card>
    );
};

export default ProgressChart;
