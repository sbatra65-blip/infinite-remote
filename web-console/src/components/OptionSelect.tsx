import { Label, ListBox, Select } from '@heroui/react'

export interface Option {
  id: string
  label: string
}

export function OptionSelect({
  label,
  options,
  value,
  onChange,
  className,
  hideLabel,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (value: string) => void
  className?: string
  hideLabel?: boolean
}) {
  return (
    <Select
      className={className}
      aria-label={hideLabel ? label : undefined}
      value={value}
      onChange={(key) => {
        if (key != null && !Array.isArray(key)) onChange(String(key))
      }}
    >
      {!hideLabel && <Label>{label}</Label>}
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {options.map((o) => (
            <ListBox.Item key={o.id} id={o.id} textValue={o.label}>
              {o.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}
