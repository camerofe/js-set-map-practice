# JavaScript 集合核心方法：`Set` 专项练习

> 共 10 题，分为「基础去重与属性操作」「高性能查找与字符串处理」「集合数学运算」「进阶陷阱与综合」四个模块，训练 `Set` 的去重、查改、集合运算及引用判重等实战能力。

## 知识速览

| 操作 | 写法 | 说明 |
| --- | --- | --- |
| 创建集合 | `new Set(iterable)` | 自动去重，保持插入顺序 |
| 转数组 | `[...set]` 或 `Array.from(set)` | 便于继续使用数组方法 |
| 判断存在 | `set.has(value)` | 平均 O(1)，比 `includes()` 更快 |
| 添加元素 | `set.add(value)` | 已存在时不重复添加 |
| 删除元素 | `set.delete(value)` | 返回是否删除成功 |
| 元素个数 | `set.size` | 只读属性 |
| 遍历 | `for...of` / `set.forEach()` | `forEach` 回调参数为 `(value, value, set)` |

```js
const set = new Set([1, 2, 2, 3]); // Set { 1, 2, 3 }
[...set];                          // [1, 2, 3]
set.has(2);                        // true
set.add(4); set.delete(1); set.size; // 3
```

- 集合数学运算：ES2025 提供了原生方法（返回 `Set`，需用 `[...]` 转数组），也常用传统写法（兼容性更好）：

```js
// 原生写法（ES2025）
setA.intersection(setB);   // 交集
setA.difference(setB);     // 差集 A - B
setA.union(setB);          // 并集
setA.isSubsetOf(setB);     // 子集判断 → boolean

// 传统写法
const intersect = [...setA].filter(x => setB.has(x));      // 交集
const diff      = [...setA].filter(x => !setB.has(x));     // 差集 A - B
const union     = [...new Set([...setA, ...setB])];        // 并集
```

- 判重规则为 **SameValueZero**：`NaN` 与 `NaN` 视为相同，只保留一个；对象按引用比较，两个内容相同的对象字面量互不相等。

## 题目目录

| 题号 | 模块 | 题目 | 核心考点 |
| :---: | --- | --- | --- |
| 1 | 基础去重与属性操作 | 跨端搜索记录合并去重 | `Set` 合并去重（保持顺序） |
| 2 | 基础去重与属性操作 | 统计文章独立访客数（UV） | `Set` + `size` |
| 3 | 基础去重与属性操作 | 识别「重复出现」的异常标签（利用 `has` 与 `add`） | `has` + `add` 找重复 |
| 4 | 高性能查找与字符串处理 | 违禁词极速过滤（`Set.has()` 实战） | `Set` 加速查找 + `filter` |
| 5 | 高性能查找与字符串处理 | 判断字符串是否包含重复字符（经典算法题） | `new Set(str).size` 对比 `length` |
| 6 | 高性能查找与字符串处理 | 批量勾选状态切换器（模拟多选列表 Toggle） | `add` / `delete` 状态切换 |
| 7 | 集合数学运算 | 寻找共同关注的好友（交集 `intersection`） | 交集（原生 / 传统写法） |
| 8 | 集合数学运算 | 对比菜单权限变更（差集 `difference`） | 双向差集 |
| 9 | 集合数学运算 | 角色权限包含关系校验（子集 `isSubsetOf`） | 子集判断 |
| 10 | 进阶陷阱与综合 | 理解 `Set` 的对象引用判重机制（避坑实战） | SameValueZero 判重规则 |

---

## 一、基础去重与属性操作

### 第 1 题：跨端搜索记录合并去重

**给定数据：**

```js
const appHistory = ['机械键盘', 'MacBook', '咖啡豆', '机械键盘'];
const webHistory = ['显示器', '咖啡豆', '人体工学椅'];
```

**需求：** 合并两端的搜索历史并去除重复项，保持原有的先后顺序，返回一个新数组。

**预期结果：** `['机械键盘', 'MacBook', '咖啡豆', '显示器', '人体工学椅']`

---

### 第 2 题：统计文章独立访客数（UV）

**给定数据：**

```js
const logs = [
  { userId: 'u101', action: 'view' },
  { userId: 'u102', action: 'click' },
  { userId: 'u101', action: 'share' },
  { userId: 'u103', action: 'view' },
  { userId: 'u102', action: 'view' }
];
```

**需求：** 利用 `Set` 的 `.size` 属性，直接计算出共有多少位不重复的独立访客（`userId`）。

**预期结果：** `3`

---

### 第 3 题：识别「重复出现」的异常标签（利用 `has` 与 `add`）

**给定数据：**

```js
const tags = ['JS', 'React', 'CSS', 'JS', 'Vue', 'React', 'JS'];
```

**需求：** 找出所有**重复出现过**的标签（注意：即使 `'JS'` 出现了 3 次，结果中也只记录一次）。

**预期结果：** `['JS', 'React']`

---

## 二、高性能查找与字符串处理

### 第 4 题：违禁词极速过滤（`Set.has()` 实战）

**给定数据：**

```js
const bannedWords = ['刷单', '代购', '外挂', '博彩', '兼职日结'];
const comments = [
  { id: 1, tag: '好评' },
  { id: 2, tag: '刷单' },
  { id: 3, tag: '物流快' },
  { id: 4, tag: '代购' }
];
```

**需求：** 先将 `bannedWords` 转为 `Set`，再配合 `filter()` 过滤掉 `tag` 在违禁词库中的评论对象。

**预期结果：** `[{ id: 1, tag: '好评' }, { id: 3, tag: '物流快' }]`

---

### 第 5 题：判断字符串是否包含重复字符（经典算法题）

**给定数据：**

```js
const str1 = 'abcdefg';
const str2 = 'hello';
```

**需求：** 编写一个函数 `hasDuplicateChars(str)`，利用 `new Set(str).size` 与 `str.length` 的对比，一行代码判断字符串中是否存在重复字符。

**预期结果：** `hasDuplicateChars(str1)` 返回 `false`，`hasDuplicateChars(str2)` 返回 `true`

---

### 第 6 题：批量勾选状态切换器（模拟多选列表 Toggle）

**给定数据：**

```js
const selectedIds = new Set([101, 102, 105]);
```

**需求：** 编写一个函数 `toggleSelect(set, id)`：如果 `set` 中已包含该 `id`，则将其移除（`delete`）；如果不包含，则将其加入（`add`），最后返回最新的数组形式 `[...set]`。测试依次传入 `102` 和 `108` 的结果。

**预期结果：** `[101, 105, 108]`

---

## 三、集合数学运算（ES2025 原生方法 vs 传统写法）

### 第 7 题：寻找共同关注的好友（交集 `intersection`）

**给定数据：**

```js
const userAFollows = new Set(['张三', '李四', '王五', '赵六']);
const userBFollows = new Set(['王五', '赵六', '孙七', '周八']);
```

**需求：** 找出两人共同关注的用户列表（返回数组）。

**预期结果：** `['王五', '赵六']`

---

### 第 8 题：对比菜单权限变更（差集 `difference`）

**给定数据：**

```js
const oldMenus = new Set(['首页', '商品管理', '订单管理', '财务报表']);
const newMenus = new Set(['首页', '商品管理', '数据看板']);
```

**需求：** 分别求出：

- `deletedMenus`：被下线的旧菜单（在 `oldMenus` 中但不在 `newMenus` 中）
- `addedMenus`：新上线的菜单（在 `newMenus` 中但不在 `oldMenus` 中）

**预期结果：** `deletedMenus` 为 `['订单管理', '财务报表']`，`addedMenus` 为 `['数据看板']`

---

### 第 9 题：角色权限包含关系校验（子集 `isSubsetOf`）

**给定数据：**

```js
const userRoles = new Set(['editor', 'viewer', 'commenter']);
const requiredRoles = new Set(['editor', 'viewer']);
```

**需求：** 判断 `requiredRoles` 是否是 `userRoles` 的**子集**（即用户是否拥有所需的全部角色；可用原生 `requiredRoles.isSubsetOf(userRoles)` 或 `[...requiredRoles].every(...)` 实现）。

**预期结果：** `true`

---

## 四、进阶陷阱与综合

### 第 10 题：理解 `Set` 的对象引用判重机制（避坑实战）

**给定数据：**

```js
const obj1 = { id: 1 };
const obj2 = { id: 1 };
const mySet = new Set([obj1, obj2, obj1, NaN, NaN]);
```

**需求：** 请先心算判断 `mySet.size` 的值是多少，然后编写一段代码，只提取 `mySet` 中**非 `NaN` 的对象元素**。

**预期结果：** `mySet.size` 为 `3`（因为 `obj1` 和 `obj2` 内存地址不同，而两个 `NaN` 会合并为 1 个）；过滤后的数组为 `[{ id: 1 }, { id: 1 }]`。

> **提示：** 可用 `Number.isNaN()` 过滤。
