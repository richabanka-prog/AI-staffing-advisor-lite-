export const parseData = ({ data, config }) => {
  if (!data?.length || !config?.metrics) return [];
  
  const currentData = data.find(item => item["Prev Current"] === "Current");
  if (!currentData) return [];
  
  return config.metrics.map(metric => {
    const value = currentData[metric.metricKey];
    const diff = currentData[metric.diffKey];
    
    // Format value based on type
    let formattedValue = value;
    if (metric.type === "percentage") {
      formattedValue = `${value}%`;
    } else if (metric.suffix) {
      formattedValue = `${value} ${metric.suffix}`;
    }
    
    // Determine trend direction and color
    let trendType = 'neutral';
    let trendText = '';
    
    if (diff && diff !== null) {
      const isNegative = diff.toString().includes('-');
      const isPositive = !isNegative && diff !== '0';
      
      // For reverse type metrics (like Time to Fill), positive change is bad
      if (metric.diffType === 'reverse') {
        trendType = isPositive ? 'negative' : isNegative ? 'positive' : 'neutral';
      } else {
        trendType = isPositive ? 'positive' : isNegative ? 'negative' : 'neutral';
      }
      
      // Format trend text
      if (metric.type === 'percentage' || diff.toString().includes('%')) {
        trendText = `${diff} last month`;
      } else {
        const diffNum = Math.abs(parseFloat(diff));
        const unit = metric.suffix === 'DAYS' ? (diffNum === 1 ? 'Day' : 'Days') : '';
        trendText = `${isNegative ? '' : '+'}${diffNum} ${unit} last month`.trim();
      }
    }
    
    return {
      title: metric.title,
      value: formattedValue,
      change: trendText,
      trendType,
      showTrend: metric.showTrend
    };
  });
};

export const getTrendIcon = (trendType) => {
  switch (trendType) {
    case 'positive':
      return 'greenUp';
    case 'negative':
      return 'redDown';
    default:
      return 'neutral';
  }
};