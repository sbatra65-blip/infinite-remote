import { SearchField } from '@heroui/react'

export function SearchBox({
  label,
  placeholder,
  value,
  onChange,
  className = 'sm:w-64',
}: {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <SearchField aria-label={label} value={value} onChange={onChange} className={className}>
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder={placeholder} />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  )
}
