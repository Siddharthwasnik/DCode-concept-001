export interface CameraRigState {
  posX: number;
  posY: number;
  posZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  manuscriptGlow: number;
}

export const INITIAL_CAMERA_RIG: CameraRigState = {
  posX: 0,
  posY: 2.35,
  posZ: 10.2,
  targetX: 0,
  targetY: 2.15,
  targetZ: -1.5,
  manuscriptGlow: 1.35,
};
