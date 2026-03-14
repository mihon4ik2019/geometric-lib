import { Shape } from '../base/Shape.js';
import { ShapeType } from '../types.js';

export interface RectangleParams {
  width: number;
  height: number;
  x?: number;
  y?: number;
}

export class Rectangle extends Shape {
  public override readonly type = ShapeType.Rectangle;

  constructor(
    params: RectangleParams,
    id?: string,
    metadata?: Record<string, unknown>
  ) {
    super(id, metadata);
    this.validateRectangleParams(params);
    this.params = { ...params };
  }

  public get width(): number {
    return this.params.width as number;
  }

  public get height(): number {
    return this.params.height as number;
  }

  public get x(): number {
    return (this.params.x as number) ?? 0;
  }

  public get y(): number {
    return (this.params.y as number) ?? 0;
  }

  /**
   * Вычисляет площадь прямоугольника
   * @returns Промис с результатом площади
   */
  public override async calculateArea(): Promise<number> {
    const area = this.width * this.height;
    return this.resolveAsync(area);
  }

  /**
   * Вычисляет периметр прямоугольника
   * @returns Промис с результатом периметра
   */
  public override async calculatePerimeter(): Promise<number> {
    const perimeter = 2 * (this.width + this.height);
    return this.resolveAsync(perimeter);
  }

  /**
   * Вычисляет длину диагонали прямоугольника
   * @returns Промис с длиной диагонали
   */
  public async calculateDiagonal(): Promise<number> {
    const diagonal = Math.sqrt(this.width ** 2 + this.height ** 2);
    return this.resolveAsync(diagonal);
  }

  /**
   * Проверяет, находится ли точка внутри прямоугольника
   * @param x - Координата X точки
   * @param y - Координата Y точки
   * @returns Промис с результатом проверки
   */
  public override async containsPoint(x: number, y: number): Promise<boolean> {
    const isInside = 
      x >= this.x && 
      x <= this.x + this.width && 
      y >= this.y && 
      y <= this.y + this.height;
    return this.resolveAsync(isInside);
  }

  private validateRectangleParams(params: RectangleParams): void {
    if (params.width <= 0 || params.height <= 0) {
      throw new Error('Ширина и высота прямоугольника должны быть положительными');
    }
  }

  protected override async validateParams(
    params: Partial<Record<string, unknown>>
  ): Promise<void> {
    await super.validateParams(params);
    const rectParams = params as Partial<RectangleParams>;
    if (rectParams.width !== undefined && rectParams.width <= 0) {
      throw new Error('Ширина должна быть положительной');
    }
    if (rectParams.height !== undefined && rectParams.height <= 0) {
      throw new Error('Высота должна быть положительной');
    }
  }
}