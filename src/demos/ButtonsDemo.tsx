import { Button } from '../stories/Button'
import { Card } from '../stories/Card'
import { Section, Label } from './shared'

export function ButtonsDemo() {
  return (
    <Section title="Buttons" description="All six variants including outline and gradient, three sizes.">
      <Card>
        <div className="space-y-8">
          <div>
            <Label>All variants</Label>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="gradient">Gradient</Button>
            </div>
          </div>

          <div>
            <Label>Outline — all sizes</Label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-3">
              <Button variant="outline" size="sm">Small outline</Button>
              <Button variant="outline" size="md">Medium outline</Button>
              <Button variant="outline" size="lg">Large outline</Button>
            </div>
          </div>

          <div>
            <Label>Gradient — all sizes</Label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-3">
              <Button variant="gradient" size="sm">Small gradient</Button>
              <Button variant="gradient" size="md">Medium gradient</Button>
              <Button variant="gradient" size="lg">Large gradient</Button>
            </div>
          </div>

          <div>
            <Label>Outline + gradient hero pattern</Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto">Start free trial</Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">Watch demo</Button>
            </div>
          </div>

          <div>
            <Label>Disabled — all variants</Label>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Button disabled>Primary</Button>
              <Button variant="secondary" disabled>Secondary</Button>
              <Button variant="outline" disabled>Outline</Button>
              <Button variant="ghost" disabled>Ghost</Button>
              <Button variant="danger" disabled>Danger</Button>
              <Button variant="gradient" disabled>Gradient</Button>
            </div>
          </div>
        </div>
      </Card>
    </Section>
  )
}
