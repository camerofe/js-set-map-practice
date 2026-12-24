// 1.
const appHistory = ['机械键盘', 'MacBook', '咖啡豆', '机械键盘'];
const webHistory = ['显示器', '咖啡豆', '人体工学椅'];

const newHistory = [...new Set([...appHistory, ...webHistory])];
console.log(newHistory);


// 2.
const logs = [
    { userId: 'u101', action: 'view' },
    { userId: 'u102', action: 'click' },
    { userId: 'u101', action: 'share' },
    { userId: 'u103', action: 'view' },
    { userId: 'u102', action: 'view' }
];

const size = new Set(logs.map(item => item.userId)).size;
console.log(size);

// 3.
const tags = ['JS', 'React', 'CSS', 'JS', 'Vue', 'React', 'JS'];
const unique = new Set();
