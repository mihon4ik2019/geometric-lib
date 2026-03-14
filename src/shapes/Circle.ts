import { Shape } from '../base/Shape.js';
import { ShapeType } from '../types.js';

export interface CircleParams {
  radius: number;
  x?: number;
  y?: number;
}

export class Circle extends Shape {
  public override readonly type = ShapeType.Circle;

  constructor(
    params: CircleParams,
    id?: string,
    metadata?: Record<string, unknown>
  ) {
    super(id, metadata);
    this.validateCircleParams(params);
    this.params = { ...params };
  }

  public get radius(): number {
    return this.params.radius as number;
  }

  public get x(): number {
    return (this.params.x as number) ?? 0;
  }

  public get y(): number {
    return (this.params.y as number) ?? 0;
  }

  /**
   * Вычисляет площадь круга
   * @returns Промис с результатом площади
   */
  public override async calculateArea(): Promise<number> {
    const area = Math.PI * this.radius ** 2;
    return this.resolveAsync(area);
  }

  /**
   * Вычисляет длину окружности
   * @returns Промис с результатом длины окружности
   */
  public override async calculatePerimeter(): Promise<number> {
    const circumference = 2 * Math.PI * this.radius;
    return this.resolveAsync(circumference);
  }

  /**
   * Вычисляет диаметр круга
   * @returns Промис с результатом диаметра
   */
  public async calculateDiameter(): Promise<number> {
    const diameter = 2 * this.radius;
    return this.resolveAsync(diameter);
  }

  /**
   * Проверяет, находится ли точка внутри круга
   * @param x - Координата X точки
   * @param y - Координата Y точки
   * @returns Промис с результатом проверки
   */
  public override async containsPoint(x: number, y: number): Promise<boolean> {
    const dx = x - this.x;
    const dy = y - this.y;
    const distance = Math.sqrt(dx ** 2 + dy ** 2);
    const isInside = distance <= this.radius;
    return this.resolveAsync(isInside);
  }

  private validateCircleParams(params: CircleParams): void {
    if (params.radius <= 0) {
      throw new Error('Радиус круга должен быть положительным');
    }
  }

  protected override async validateParams(
    params: Partial<Record<string, unknown>>
  ): Promise<void> {
    await super.validateParams(params);
    const circleParams = params as Partial<CircleParams>;
    if (circleParams.radius !== undefined && circleParams.radius <= 0) {
      throw new Error('Радиус должен быть положительным');
    }
  }
}