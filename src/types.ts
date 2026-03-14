export enum ShapeType {
  Rectangle = 'rectangle',
  Triangle = 'triangle',
  Circle = 'circle'
}

export interface IShape {
  readonly id: string;
  readonly type: ShapeType;
  readonly createdAt: Date;
  
  calculateArea(): Promise<number>;
  calculatePerimeter(): Promise<number>;
  containsPoint(x: number, y: number): Promise<boolean>;
  toJSON(): Record<string, unknown>;
  update(params: Partial<Record<string, unknown>>): Promise<void>;
}

export interface ShapeChangeEvent {
  shapeId: string;
  previousValues: Record<string, unknown>;
  newValues: Record<string, unknown>;
  timestamp: Date;
}

export interface ShapeFactoryOptions {
  id?: string;
  metadata?: Record<string, unknown>;
}