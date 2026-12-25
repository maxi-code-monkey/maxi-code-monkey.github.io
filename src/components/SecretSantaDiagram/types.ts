interface DiagramNode {
  x: number;
  y: number;
  width: number;
  title: string;
  detail?: string;
  /** On the main path, from the browser to the database. */
  main?: boolean;
}

export interface Arrangement {
  viewBox: string;
  nodes: DiagramNode[];
  /** SVG paths, each ending in an arrowhead. */
  arrows: string[];
}
