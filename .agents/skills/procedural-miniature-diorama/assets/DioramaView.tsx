import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { OrthographicCamera } from 'three'

function Framing({ radius }: { radius: number }) {
  const { camera, size } = useThree()
  const fit = Math.max(1, Math.min(size.width, size.height)) * .82 / (2 * radius)
  const previousFit = useRef<number | undefined>(undefined)

  useLayoutEffect(() => {
    if (!(camera instanceof OrthographicCamera)) return
    // Preserve the viewer's relative zoom when the viewport changes shape.
    const userZoom = previousFit.current ? camera.zoom / previousFit.current : 1
    camera.zoom = fit * userZoom
    camera.updateProjectionMatrix()
    previousFit.current = fit
  }, [camera, fit])

  return <OrbitControls makeDefault enablePan={false} enableDamping
    minZoom={fit * .65} maxZoom={fit * 4} minPolarAngle={.12} maxPolarAngle={Math.PI * .47}/>
}

// radius is the bounding sphere of the whole subject, centred on the origin.
export default function DioramaView({ radius, children }: { radius: number; children: ReactNode }) {
  if (!(radius > 0 && Number.isFinite(radius))) throw new Error('radius must be a positive finite world-space distance')
  return <Canvas orthographic shadows dpr={[1, 1.5]} style={{touchAction: 'none'}}
    camera={{position: [radius * 2.5, radius * 2.1, radius * 2.5], near: radius * .01, far: radius * 12}}>
    <color attach="background" args={['#efe8dc']}/>
    <hemisphereLight args={['#fff4dc', '#83969b', 1]}/>
    <directionalLight position={[radius * 2, radius * 3, radius]} intensity={2.1} castShadow
      shadow-camera-left={-radius} shadow-camera-right={radius}
      shadow-camera-top={radius} shadow-camera-bottom={-radius}
      shadow-camera-near={radius * .01} shadow-camera-far={radius * 7} shadow-normalBias={radius * .001}/>
    <Framing radius={radius}/>
    {children}
  </Canvas>
}
