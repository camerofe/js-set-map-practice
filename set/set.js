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
const repeatTags = new Set();
tags.forEach(val => {
    if (unique.has(val)) {
        repeatTags.add(val);
    } else {
        unique.add(val);
    }
});
console.log([...repeatTags]);

//4.
const bannedWords = ['刷单', '代购', '外挂', '博彩', '兼职日结'];
const comments = [
    { id: 1, tag: '好评' },
    { id: 2, tag: '刷单' },
    { id: 3, tag: '物流快' },
    { id: 4, tag: '代购' }
];

const bannedSet = new Set(bannedWords);
const filterArray = comments.filter(val => !bannedSet.has(val.tag));
console.log(filterArray);


// 5.
const str1 = 'abcdefg';
const str2 = 'hello';

const hasDuplicateChars = str => str.length !== new Set(str).size;
console.log(hasDuplicateChars(str1));
console.log(hasDuplicateChars(str2));


// 6.
const selectedIds = new Set([101, 102, 105]);
const toggleSelect = (set, id) => {
    if (set.has(id)) {
        set.delete(id);
    } else {
        set.add(id);
    }
    return [...set];
}

const arr1 = toggleSelect(selectedIds, 102);
const arr2 = toggleSelect(selectedIds, 108);
console.log(arr2);

// 7.

const userAFollows = new Set(['张三', '李四', '王五', '赵六']);
const userBFollows = new Set(['王五', '赵六', '孙七', '周八']);

// es2025原生方法 
const intersection = [...userAFollows.intersection(userBFollows)];
console.log(intersection);

// 传统写法
const intersection1 = [...userAFollows].filter(val => userBFollows.has(val));
console.log(intersection1);

// 8.
const oldMenus = new Set(['首页', '商品管理', '订单管理', '财务报表']);
const newMenus = new Set(['首页', '商品管理', '数据看板']);

// es2025原生方法
const deletedMenus = [...oldMenus.difference(newMenus)];
const addedMenus = [...newMenus.difference(oldMenus)];
console.log(deletedMenus, addedMenus);

//传统写法
const deletedMenus1 = [...oldMenus].filter(val => !newMenus.has(val));
const addedMenus1 = [...newMenus].filter(val => !oldMenus.has(val));
console.log(deletedMenus1, addedMenus1);


// 9.
const userRoles = new Set(['editor', 'viewer', 'commenter']);
const requiredRoles = new Set(['editor', 'viewer']);

// es2025原生方法
const res = requiredRoles.isSubsetOf(userRoles);
console.log(res);

//传统写法
const res1 = [...requiredRoles].every(val => userRoles.has(val));
console.log(res1);

// 10.

const obj1 = { id: 1 };
const obj2 = { id: 1 };
const mySet = new Set([obj1, obj2, obj1, NaN, NaN]);
console.log(mySet.size); // 3

const notNaNEles = [...mySet].filter(val => !Number.isNaN(val));
console.log(notNaNEles);








