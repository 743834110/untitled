# TypeScript 编码规范

## 1. 命名规范

### 1.1 文件命名
- 使用 `kebab-case` 命名文件：`user-profile.ts`, `auth-service.ts`
- 类型定义文件使用 `.d.ts` 后缀：`types.d.ts`
- 测试文件使用 `.spec.ts` 或 `.test.ts` 后缀

### 1.2 变量命名
- 使用 `camelCase` 命名变量：
```typescript
const userName: string;
let isActive: boolean;
```
- 使用有意义的描述性名称，避免缩写

### 1.3 接口和类型
- 使用 `PascalCase` 命名接口和类型
- 接口名不要使用 `I` 前缀
```typescript
interface UserProfile {
  id: number;
  name: string;
}

type ApiResponse<T> = {
  data: T;
  status: number;
};
```

### 1.4 枚举
- 使用 `PascalCase` 命名枚举
- 枚举值使用 `SCREAMING_SNAKE_CASE`
```typescript
enum HttpStatus {
  OK = 200,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500
}
```

## 2. 类型声明

### 2.1 显式类型声明
- 对于函数参数和返回值，始终显式声明类型
```typescript
function getUserById(id: number): Promise<User> {
  // ...
}
```

### 2.2 类型推断
- 对于简单变量声明，可以利用 TypeScript 的类型推断
```typescript
// 好的做法
const name = 'John';  // TypeScript 会推断为 string
const numbers = [1, 2, 3];  // TypeScript 会推断为 number[]

// 不必要的类型声明
const name: string = 'John';  // 类型冗余
```

### 2.3 联合类型和类型别名
- 使用联合类型表示多种可能的类型
- 使用类型别名提高代码可读性
```typescript
type Status = 'pending' | 'success' | 'error';
type ApiHandler<T> = (data: T) => Promise<void>;
```

## 3. 函数

### 3.1 参数类型
- 始终为函数参数声明类型
- 使用可选参数或默认值，而不是 undefined
```typescript
// 好的做法
function createUser(name: string, age?: number) { }

// 避免这样做
function createUser(name: string, age: number | undefined) { }
```

### 3.2 异步函数
- 始终使用 async/await 而不是直接使用 Promise
- 正确处理错误
```typescript
async function fetchData(): Promise<Data> {
  try {
    const response = await api.get('/data');
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
}
```

## 4. 类

### 4.1 访问修饰符
- 明确声明成员的访问修饰符（public/private/protected）
- 使用 private 而不是 #
```typescript
class User {
  private id: number;
  public name: string;
  protected email: string;
}
```

### 4.2 构造函数
- 使用参数属性简化构造函数
```typescript
class User {
  constructor(
    private readonly id: number,
    public name: string,
    protected email: string
  ) {}
}
```

## 5. 泛型

### 5.1 命名约定
- 使用有意义的泛型名称
- 单个字母用于简单泛型
```typescript
// 简单泛型
interface List<T> {
  items: T[];
}

// 复杂泛型
interface ApiResponse<DataType, MetaType> {
  data: DataType;
  meta: MetaType;
}
```

## 6. null 和 undefined

### 6.1 空值处理
- 使用可选链操作符 ?.
- 使用空值合并操作符 ??
```typescript
const userName = user?.name ?? 'Anonymous';
```

### 6.2 类型断言
- 优先使用类型守卫而不是类型断言
```typescript
// 好的做法
if (isUser(data)) {
  console.log(data.name);
}

// 避免过度使用类型断言
const user = data as User;
```

## 7. 模块导入导出

### 7.1 导入
- 使用命名导入
- 避免使用默认导入
```typescript
// 好的做法
import { useState, useEffect } from 'react';

// 避免这样做
import * as React from 'react';
```

### 7.2 导出
- 优先使用命名导出
- 限制每个文件的导出数量
```typescript
// 好的做法
export interface User { }
export function createUser() { }

// 避免默认导出
export default function() { }
```

## 8. 代码组织

### 8.1 文件结构
- 每个文件应该只有一个主要职责
- 相关的类型定义应该放在一起
- 导出的���型应该在文件顶部

### 8.2 注释
- 使用 JSDoc 注释来描述复杂的类型、接口和函数
```typescript
/**
 * 用户服务类
 * @template T - 用户数据类型
 */
class UserService<T> {
  /**
   * 创建新用户
   * @param data - 用户数据
   * @returns 创建的用户ID
   */
  async createUser(data: T): Promise<number> {
    // ...
  }
}
```
