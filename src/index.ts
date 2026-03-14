export { ShapeType, type IShape, type ShapeChangeEvent, type ShapeFactoryOptions } from './types.js';
export { Shape } from './base/Shape.js';
export { Rectangle, type RectangleParams } from './shapes/Rectangle.js';
export { Triangle, type TriangleParams } from './shapes/Triangle.js';
export { Circle, type CircleParams } from './shapes/Circle.js';
export { ShapeFactory } from './factory/ShapeFactory.js';
import { ShapeFactory } from './factory/ShapeFactory.js';
export default ShapeFactory;