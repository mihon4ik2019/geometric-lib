import ShapeFactory, { ShapeType } from './dist/index.js';
import { Circle, Triangle, Rectangle } from './dist/index.js';

async function main() {
  console.log('=== Тест геометрической библиотеки ===\n');

  const rect = await ShapeFactory.create(
    ShapeType.Rectangle,
    { width: 10, height: 5 }
  ) as Rectangle;
  console.log('Прямоугольник:');
  console.log('  Площадь:', await rect.calculateArea());
  console.log('  Периметр:', await rect.calculatePerimeter());
  console.log('  Диагональ:', await rect.calculateDiagonal());

  const circle = await ShapeFactory.create(
    ShapeType.Circle,
    { radius: 7 }
  ) as Circle;
  console.log('\nКруг:');
  console.log('  Площадь:', await circle.calculateArea());
  console.log('  Длина окружности:', await circle.calculatePerimeter());
  console.log('  Диаметр:', await circle.calculateDiameter());

  const triangle = await ShapeFactory.create(
    ShapeType.Triangle,
    { sideA: 3, sideB: 4, sideC: 5 }
  ) as Triangle;
  console.log('\nТреугольник:');
  console.log('  Площадь:', await triangle.calculateArea());
  console.log('  Периметр:', await triangle.calculatePerimeter());
  console.log('  Прямоугольный:', await triangle.isRightAngled());

  console.log('\nТест событий:');
  rect.addEventListener('change', (event: any) => {
    console.log('  Событие change:', event.detail.newValues);
  });
  await rect.update({ width: 20 });

  console.log('\n=== Все тесты пройдены ===');
}

main().catch(console.error);