import { ShapeType, ShapeFactoryOptions } from '../types.js';
import { Shape } from '../base/Shape.js';
import { Rectangle, RectangleParams } from '../shapes/Rectangle.js';
import { Triangle, TriangleParams } from '../shapes/Triangle.js';
import { Circle, CircleParams } from '../shapes/Circle.js';

export class ShapeFactory {
  private static registry = new Map<
    ShapeType, 
    (params: unknown, id?: string, metadata?: Record<string, unknown>) => Shape
  >([
    [ShapeType.Rectangle, (params, id, meta) => 
      new Rectangle(params as RectangleParams, id, meta)],
    [ShapeType.Triangle, (params, id, meta) => 
      new Triangle(params as TriangleParams, id, meta)],
    [ShapeType.Circle, (params, id, meta) => 
      new Circle(params as CircleParams, id, meta)],
  ]);

  /**
   * Создаёт экземпляр фигуры указанного типа
   * @template T - Тип ожидаемого класса фигуры
   * @template P - Тип параметров для фигуры
   * @param type - Идентификатор типа фигуры
   * @param params - Параметры фигуры
   * @param options - Дополнительные опции фабрики
   * @returns Промис с созданным экземпляром фигуры
   */
  public static async create<T extends Shape, P extends Record<string, unknown>>(
    type: ShapeType,
    params: P,
    options?: ShapeFactoryOptions
  ): Promise<T> {
    const constructor = this.registry.get(type);
    if (!constructor) {
      throw new Error(`Тип фигуры "${type}" не зарегистрирован`);
    }
    await new Promise(resolve => setTimeout(resolve, 0));
    const shape = constructor(params, options?.id, options?.metadata) as T;
    return shape;
  }

  /**
   * Регистрирует новый тип фигуры в фабрике
   * @param type - Уникальный идентификатор типа фигуры
   * @param constructor - Функция-конструктор для создания фигуры
   */
  public static register(
    type: ShapeType,
    constructor: (params: unknown, id?: string, metadata?: Record<string, unknown>) => Shape
  ): void {
    if (this.registry.has(type)) {
      console.warn(`Тип фигуры "${type}" уже зарегистрирован, выполняется перезапись`);
    }
    this.registry.set(type, constructor);
  }

  /**
   * Отменяет регистрацию типа фигуры
   * @param type - Тип фигуры для отмены регистрации
   * @returns Результат операции удаления
   */
  public static unregister(type: ShapeType): boolean {
    return this.registry.delete(type);
  }

  /**
   * Возвращает список зарегистрированных типов фигур
   * @returns Массив доступных типов фигур
   */
  public static getRegisteredTypes(): ShapeType[] {
    return Array.from(this.registry.keys());
  }

  /**
   * Проверяет, зарегистрирован ли тип фигуры
   * @param type - Тип фигуры для проверки
   * @returns Результат проверки
   */
  public static isRegistered(type: ShapeType): boolean {
    return this.registry.has(type);
  }
}