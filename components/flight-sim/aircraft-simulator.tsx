'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface AircraftSimulatorProps {
  className?: string
}

export function AircraftSimulator({ className }: AircraftSimulatorProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const initThreeJS = () => {
    try {
      if (!mountRef.current) return

      // Scene setup
      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0x87CEEB) // Sky blue
      sceneRef.current = scene

      // Camera setup
      const camera = new THREE.PerspectiveCamera(
        75,
        mountRef.current.clientWidth / mountRef.current.clientHeight,
        0.1,
        1000
      )
      camera.position.set(0, 5, 10)
      camera.lookAt(0, 0, 0)
      cameraRef.current = camera

      // Renderer setup
      const renderer = new THREE.WebGLRenderer({ antialias: true })
      renderer.setSize(
        mountRef.current.clientWidth,
        mountRef.current.clientHeight
      )
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      rendererRef.current = renderer

      // Lighting setup
      const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
      scene.add(ambientLight)

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
      directionalLight.position.set(10, 10, 5)
      directionalLight.castShadow = true
      directionalLight.shadow.mapSize.width = 2048
      directionalLight.shadow.mapSize.height = 2048
      scene.add(directionalLight)

      // Add ground plane
      const groundGeometry = new THREE.PlaneGeometry(100, 100)
      const groundMaterial = new THREE.MeshLambertMaterial({
        color: 0x228B22, // Forest green
      })
      const ground = new THREE.Mesh(groundGeometry, groundMaterial)
      ground.rotation.x = -Math.PI / 2
      ground.receiveShadow = true
      scene.add(ground)

      // Add some simple geometric shapes to make it more interesting
      const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
      const boxMaterial = new THREE.MeshLambertMaterial({ color: 0xff0000 })
      const box = new THREE.Mesh(boxGeometry, boxMaterial)
      box.position.set(2, 0.5, 0)
      box.castShadow = true
      scene.add(box)

      const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32)
      const sphereMaterial = new THREE.MeshLambertMaterial({ color: 0x0000ff })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(-2, 0.5, 0)
      sphere.castShadow = true
      scene.add(sphere)

      // Add simple aircraft model (placeholder)
      const aircraftGeometry = new THREE.ConeGeometry(0.1, 0.5, 8)
      const aircraftMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff })
      const aircraft = new THREE.Mesh(aircraftGeometry, aircraftMaterial)
      aircraft.position.set(0, 2, 0)
      aircraft.rotation.z = Math.PI / 2
      scene.add(aircraft)

      // Mount renderer
      mountRef.current.appendChild(renderer.domElement)

      setIsInitialized(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize 3D scene')
      console.error('Three.js initialization error:', err)
    }
  }

  const handleResize = () => {
    if (!mountRef.current || !rendererRef.current || !cameraRef.current) return

    const width = mountRef.current.clientWidth
    const height = mountRef.current.clientHeight

    cameraRef.current.aspect = width / height
    cameraRef.current.updateProjectionMatrix()
    rendererRef.current.setSize(width, height)
  }

  const animate = () => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return

    animationIdRef.current = requestAnimationFrame(animate)

    // Simple animation - rotate the box
    const box = sceneRef.current.children.find(
      (child) => child instanceof THREE.Mesh && child.geometry instanceof THREE.BoxGeometry
    ) as THREE.Mesh | undefined

    if (box) {
      box.rotation.x += 0.01
      box.rotation.y += 0.01
    }

    rendererRef.current.render(sceneRef.current, cameraRef.current)
  }

  const cleanup = () => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current)
      animationIdRef.current = null
    }

    if (rendererRef.current && mountRef.current) {
      mountRef.current.removeChild(rendererRef.current.domElement)
      rendererRef.current.dispose()
      rendererRef.current = null
    }

    if (sceneRef.current) {
      sceneRef.current.clear()
      sceneRef.current = null
    }

    cameraRef.current = null
  }

  useEffect(() => {
    initThreeJS()

    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      cleanup()
    }
  }, [])

  const resetCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 5, 10)
      cameraRef.current.lookAt(0, 0, 0)
    }
  }

  if (error) {
    return (
      <div className={cn('flex items-center justify-center h-full bg-destructive/10', className)}>
        <div className="text-center p-8">
          <h3 className="text-lg font-semibold text-destructive mb-2">3D Scene Error</h3>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Reload Page
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('relative w-full h-full overflow-hidden', className)}>
      <div
        ref={mountRef}
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />
      
      {isInitialized && (
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            onClick={resetCamera}
            variant="secondary"
            size="sm"
            className="bg-background/80 backdrop-blur-sm"
          >
            Reset View
          </Button>
        </div>
      )}

      {!isInitialized && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Initializing 3D scene...</p>
          </div>
        </div>
      )}
    </div>
  )
}