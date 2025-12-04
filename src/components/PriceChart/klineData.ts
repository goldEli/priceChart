const randomWithRange = (min: number, max: number) => {
  return Math.random() * (max - min) + min;
};

const onMock = () => {
  return Array.from({ length: 30 }, (_, i) => {
    let close = 0;
    if (i < 10) {
      close = randomWithRange(8000, 15000);
    } else if (i < 20 && i > 15) {
      close = randomWithRange(45000, 50000);
    } else if (i < 20) {
      close = randomWithRange(15000, 20000);
    } else {
      close = randomWithRange(20000, 25000);
    }
    return {
      time: Date.now() - i * 60 * 60 * 1000,
      open: Math.random() * 10000,
      high: Math.random() * 10000,
      low: Math.random() * 10000,
      close: close,
      volume: Math.random() * 1000,
    };
  });
};
// Mock BTC kline data (1-hour intervals for last 24 hours)
export const klineData = onMock();
