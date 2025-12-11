import { Header } from '@/app/header'
import { AircraftSimulator } from '@/components/flight-sim/aircraft-simulator'

export default function SimulatorPage() {
  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden">
      <Header className="flex items-center w-full border-b border-border" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <h1 className="text-2xl font-bold tracking-tight">Flight Simulator</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Interactive 3D flight simulation environment powered by Three.js
          </p>
          <div className="mt-3 text-xs text-muted-foreground">
            <p className="font-medium mb-1">Usage Instructions:</p>
            <ul className="list-disc list-inside space-y-0.5">
              <li>Click and drag to rotate camera view</li>
              <li>Use mouse wheel to zoom in/out</li>
              <li>Canvas automatically adapts to screen size</li>
              <li>Gameplay features coming soon</li>
            </ul>
          </div>
        </div>
        <div className="flex-1 relative">
          <AircraftSimulator />
        </div>
      </div>
    </div>
  )
}