import * as THREE from 'three';

/**
 * LatheGeometry for a stepped lotus temple pillar capital.
 */
export function createPillarCapitalGeometry(): THREE.LatheGeometry {
  const points = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.56, 0),
    new THREE.Vector2(0.62, 0.1),
    new THREE.Vector2(0.48, 0.22),
    new THREE.Vector2(0.68, 0.38),
    new THREE.Vector2(0.76, 0.56),
    new THREE.Vector2(0.54, 0.68),
    new THREE.Vector2(0.84, 0.78),
    new THREE.Vector2(0.88, 0.94),
    new THREE.Vector2(0.01, 0.94),
  ];
  const geo = new THREE.LatheGeometry(points, 16);
  geo.computeVertexNormals();
  return geo;
}

/**
 * LatheGeometry for a traditional brass oil lamp (deepam / diya) bowl and stem.
 */
export function createOilLampGeometry(): THREE.LatheGeometry {
  const points = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.22, 0),
    new THREE.Vector2(0.24, 0.03),
    new THREE.Vector2(0.16, 0.08),
    new THREE.Vector2(0.09, 0.16),
    new THREE.Vector2(0.075, 0.28),
    new THREE.Vector2(0.14, 0.34),
    new THREE.Vector2(0.26, 0.42),
    new THREE.Vector2(0.29, 0.48),
    new THREE.Vector2(0.25, 0.49),
    new THREE.Vector2(0.19, 0.42),
    new THREE.Vector2(0.01, 0.39),
  ];
  const geo = new THREE.LatheGeometry(points, 20);
  geo.computeVertexNormals();
  return geo;
}

/**
 * ExtrudeGeometry with bevels for the carved Torana temple gateway lintel beam.
 */
export function createToranaLintelGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-4.8, -0.55);
  shape.lineTo(4.8, -0.55);
  shape.lineTo(4.8, 0.15);
  shape.lineTo(5.25, 0.42);
  shape.lineTo(5.25, 0.65);
  shape.lineTo(4.3, 0.85);
  shape.lineTo(1.8, 0.85);
  shape.lineTo(1.1, 1.32);
  shape.lineTo(-1.1, 1.32);
  shape.lineTo(-1.8, 0.85);
  shape.lineTo(-4.3, 0.85);
  shape.lineTo(-5.25, 0.65);
  shape.lineTo(-5.25, 0.42);
  shape.lineTo(-4.8, 0.15);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.5,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.75);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Gently arched open manuscript leaf geometry.
 */
export function createCurvedPageGeometry(side: 'left' | 'right'): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.95, 1.24, 14, 4);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    // Normalize 0 at spine, 1 at outer page edge
    const u = side === 'right' ? (x + 0.475) / 0.95 : (0.475 - x) / 0.95;
    const lift = Math.sin(u * Math.PI * 0.85) * 0.14 - u * 0.06;
    pos.setZ(i, lift);
  }
  geo.computeVertexNormals();
  return geo;
}
