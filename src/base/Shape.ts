import { IShape, ShapeType, ShapeChangeEvent } from '../types.js';

export abstract class Shape extends EventTarget implements IShape {
  public readonly id: string;
  public abstract readonly type: ShapeType;
  public readonly createdAt: Date;
  protected readonly metadata: Record<string, unknown>;
  protected params: Record<string, unknown>;

  constructor(id?: string, metadata?: Record<string, unknown>) {
    super();
    this.id = id ?? crypto.randomUUID?.() ?? this.generateId();
    this.createdAt = new Date();
    this.metadata = metadata ?? {};
    this.params = {};
    
    this.dispatchEvent(new CustomEvent('create', {
      detail: { shapeId: this.id, timestamp: this.createdAt }
    }));
  }

  private generateId(): string {
    return `shape_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  }

  public abstract calculateArea(): Promise<number>;
  public abstract calculatePerimeter(): Promise<number>;
  public abstract containsPoint(x: number, y: number): Promise<boolean>;

  public toJSON(): Record<string, unknown> {
    return {
      id: this.id,
      type: this.type,
      createdAt: this.createdAt.toISOString(),
      params: { ...this.params },
      metadata: { ...this.metadata }
    };
  }

  /**
   * Обновляет параметры фигуры и генерирует событие 'change'
   * @param params - Частичные параметры для обновления
   */
  public async update(params: Partial<Record<string, unknown>>): Promise<void> {
    const previousValues = { ...this.params };
    await this.validateParams(params);
    this.params = { ...this.params, ...params };
    
    const changeEvent = new CustomEvent<ShapeChangeEvent>('change', {
      detail: {
        shapeId: this.id,
        previousValues,
        newValues: { ...this.params },
        timestamp: new Date()
      }
    });
    this.dispatchEvent(changeEvent);
  }

  protected async validateParams(params: Partial<Record<string, unknown>>): Promise<void> {
    for (const [key, value] of Object.entries(params)) {
      if (typeof value === 'number' && value < 0) {
        throw new Error(`Параметр "${key}" не может быть отрицательным`);
      }
    }
  }

  protected async resolveAsync<T>(value: T, delay = 0): Promise<T> {
    if (delay > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    return value;
  }
}