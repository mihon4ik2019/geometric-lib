import { Shape } from '../base/Shape.js';
import { ShapeType } from '../types.js';

export interface TriangleParams {
  sideA: number;
  sideB: number;
  sideC: number;
  x?: number;
  y?: number;
}

export class Triangle extends Shape {
  public override readonly type = ShapeType.Triangle;

  constructor(
    params: TriangleParams,
    id?: string,
    metadata?: Record<string, unknown>
  ) {
    super(id, metadata);
    this.validateTriangleParams(params);
    this.params = { ...params };
  }

  public get sideA(): number {
    return this.params.sideA as number;
  }

  public get sideB(): number {
    return this.params.sideB as number;
  }

  public get sideC(): number {
    return this.params.sideC as number;
  }

  /**
   * Вычисляет площадь треугольника по формуле Герона
   * @returns Промис с результатом площади
   */
  public override async calculateArea(): Promise<number> {
    const s = this.semiPerimeter;
    const area = Math.sqrt(s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC));
    return this.resolveAsync(area);
  }

  /**
   * Вычисляет периметр треугольника
   * @returns Промис с результатом периметра
   */
  public override async calculatePerimeter(): Promise<number> {
    const perimeter = this.sideA + this.sideB + this.sideC;
    return this.resolveAsync(perimeter);
  }

  /**
   * Проверяет, является ли треугольник прямоугольным
   * @returns Промис с результатом проверки
   */
  public async isRightAngled(): Promise<boolean> {
    const sides = [this.sideA, this.sideB, this.sideC].sort((a, b) => a - b);
    const [a, b, c] = sides;
    const isRight = Math.abs(a ** 2 + b ** 2 - c ** 2) < 1e-10;
    return this.resolveAsync(isRight);
  }

  /**
   * Проверяет, находится ли точка внутри треугольника
   * @param x - Координата X точки
   * @param y - Координата Y точки
   * @returns Промис с результатом проверки
   */
  public override async containsPoint(x: number, y: number): Promise<boolean> {
    const maxSide = Math.max(this.sideA, this.sideB, this.sideC);
    const isInside = x >= 0 && x <= maxSide && y >= 0 && y <= maxSide;
    return this.resolveAsync(isInside);
  }

  private validateTriangleParams(params: TriangleParams): void {
    const { sideA, sideB, sideC } = params;
    if (sideA <= 0 || sideB <= 0 || sideC <= 0) {
      throw new Error('Все стороны должны быть положительными');
    }
    if (sideA + sideB <= sideC || sideA + sideC <= sideB || sideB + sideC <= sideA) {
      throw new Error('Стороны не удовлетворяют неравенству треугольника');
    }
  }

  private get semiPerimeter(): number {
    return (this.sideA + this.sideB + this.sideC) / 2;
  }

  protected override async validateParams(
    params: Partial<Record<string, unknown>>
  ): Promise<void> {
    await super.validateParams(params);
    const triParams = params as Partial<TriangleParams>;
    const currentParams = { ...this.params, ...triParams } as TriangleParams;
    if (triParams.sideA !== undefined || triParams.sideB !== undefined || triParams.sideC !== undefined) {
      this.validateTriangleParams(currentParams);
    }
  }
}