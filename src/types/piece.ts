export type Point = {
  x: number;
  y: number;
};

export type PieceLocation = {
  kind: 'exact' | 'area';
  name: string;
  coordinate: { lat: number; lng: number };
};

type TextContent = { type: 'text'; text: string };
type MapContent = { type: 'map'; placeId: string | null };
type CanvasContent = { type: 'canvas'; strokes: unknown[] };

export type PieceContent = TextContent | MapContent | CanvasContent;

export type Piece = {
  id: string;
  title: string;
  durationMinutes: number;
  description: string;
  content: PieceContent;
  location: PieceLocation | null;
  position: Point;
};

export type PieceType = PieceContent['type'];
