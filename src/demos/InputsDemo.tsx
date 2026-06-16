import { Card } from '../stories/Card'
import { Input } from '../stories/Input'
import { Section, Label, SearchIcon, MailIcon } from './shared'

export function InputsDemo() {
  return (
    <Section title="Inputs" description="Text fields with labels, hints, errors, icons, and all three sizes.">
      <Card>
        <div className="space-y-8">
          <div>
            <Label>1 → 2 → 3 columns</Label>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Input label="Full name" placeholder="Jane Doe" />
              <Input label="Email" placeholder="you@example.com" icon={<MailIcon />} />
              <Input label="Username" placeholder="janedoe" hint="Lowercase letters and numbers." />
            </div>
          </div>

          <div>
            <Label>States</Label>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Input label="Valid" placeholder="hello@neo.com" />
              <Input label="Error" placeholder="https://" error="Please enter a valid URL." />
              <Input label="Disabled" value="Cannot edit" disabled />
            </div>
          </div>

          <div>
            <Label>Sizes</Label>
            <div className="grid gap-4 sm:grid-cols-3">
              <Input label="Small" placeholder="sm" size="sm" />
              <Input label="Medium" placeholder="md" size="md" />
              <Input label="Large" placeholder="lg" size="lg" />
            </div>
          </div>

          <div>
            <Label>Full-width search</Label>
            <Input placeholder="Search anything..." icon={<SearchIcon />} size="lg" />
          </div>
        </div>
      </Card>
    </Section>
  )
}
