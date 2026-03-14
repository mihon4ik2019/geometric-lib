```markdown
# Geometric Library

Библиотека TypeScript для работы с геометрическими фигурами.

## Установка

Библиотека не опубликована в npm. Подключите её через клонирование репозитория:

```bash
git clone https://github.com/mihon4ik2019/geometric-lib.git
cd geometric-lib
npm install
npm run build
```

## Подключение в проект

Скопируйте папку `dist` в ваш проект и импортируйте библиотеку:

```typescript
import ShapeFactory, { ShapeType } from './dist/index.js';
```

## Быстрый старт

```typescript
// Создание прямоугольника
const rect = await ShapeFactory.create(
  ShapeType.Rectangle,
  { width: 10, height: 5 }
);
console.log(await rect.calculateArea());      // 50
console.log(await rect.calculatePerimeter()); // 30

// Создание круга
const circle = await ShapeFactory.create(
  ShapeType.Circle,
  { radius: 7 }
);
console.log(await circle.calculateArea());        // ~153.94
console.log(await circle.calculateDiameter());    // 14

// Создание треугольника
const triangle = await ShapeFactory.create(
  ShapeType.Triangle,
  { sideA: 3, sideB: 4, sideC: 5 }
);
console.log(await triangle.calculateArea());      // 6
console.log(await triangle.isRightAngled());      // true
```

## API фигур

### Общие методы

Все фигуры поддерживают следующие методы:

- `calculateArea(): Promise<number>` — вычисляет площадь
- `calculatePerimeter(): Promise<number>` — вычисляет периметр
- `containsPoint(x, y): Promise<boolean>` — проверяет, находится ли точка внутри фигуры
- `update(params): Promise<void>` — обновляет параметры фигуры
- `toJSON(): object` — возвращает объект с данными фигуры
- `id: string` — уникальный идентификатор
- `type: ShapeType` — тип фигуры
- `createdAt: Date` — дата создания

### Прямоугольник (Rectangle)

Параметры: `width`, `height`, `x?`, `y?`

Дополнительные методы:
- `calculateDiagonal(): Promise<number>` — длина диагонали

### Круг (Circle)

Параметры: `radius`, `x?`, `y?`

Дополнительные методы:
- `calculateDiameter(): Promise<number>` — диаметр

### Треугольник (Triangle)

Параметры: `sideA`, `sideB`, `sideC`, `x?`, `y?`

Дополнительные методы:
- `isRightAngled(): Promise<boolean>` — проверка на прямоугольность

## События

Все фигуры наследуют `EventTarget` и поддерживают события:

```typescript
const shape = await ShapeFactory.create(
  ShapeType.Rectangle,
  { width: 10, height: 10 }
);

// Подписка на изменение параметров
shape.addEventListener('change', (event: any) => {
  console.log(event.detail.newValues);
});

// Обновление параметров вызовет событие 'change'
await shape.update({ width: 20 });
```

Доступные события:
- `create` — при создании фигуры
- `change` — при изменении параметров

## Добавление новых фигур

```typescript
// 1. Создайте класс новой фигуры, наследуя от Shape
import { Shape, ShapeType } from './dist/index.js';

export class MyShape extends Shape {
  public override readonly type = 'myshape' as ShapeType;
  
  constructor(params: any, id?: string, metadata?: Record<string, unknown>) {
    super(id, metadata);
    this.params = { ...params };
  }
  
  public override async calculateArea(): Promise<number> {
    return this.resolveAsync(0);
  }
  
  public override async calculatePerimeter(): Promise<number> {
    return this.resolveAsync(0);
  }
  
  public override async containsPoint(x: number, y: number): Promise<boolean> {
    return this.resolveAsync(false);
  }
}

// 2. Зарегистрируйте фигуру в фабрике
import { ShapeFactory } from './dist/index.js';

ShapeFactory.register(
  'myshape' as ShapeType,
  (params, id, meta) => new MyShape(params, id, meta)
);

// 3. Используйте
const myShape = await ShapeFactory.create(
  'myshape' as ShapeType,
  { /* ваши параметры */ }
);
```

## Сборка

```bash
# Установка зависимостей
npm install

# Проверка типов
npx tsc --noEmit

# Сборка библиотеки
npm run build

# Режим наблюдения
npm run build:watch
```

## Требования к проекту

В вашем `tsconfig.json` должны быть указаны:

```json
{
  "compilerOptions": {
    "strict": true,
    "allowJs": false,
    "module": "ESNext",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "lib": ["ES2020", "DOM"]
  }
}
```

## Тестирование

```bash
# Установите ts-node
npm install ts-node --save-dev

# Запустите тест
npx ts-node test.ts
```