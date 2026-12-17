/**
 * Test double for `@deepseek-ai/dsh-client-ui-primitives`.
 *
 * The real package publishes one flat ESM bundle whose imports include
 * `shiki`, `katex`, `mdast-*`, `micromark-*`, `diff`, `anser`, and
 * `simple-icons`, plus its own CSS modules, and it declares none of them: it
 * is meant to be tree-shaken by the Web shell's bundler, which then serves the
 * result to every plugin through the shared module table. Nothing outside that
 * bundler can import it, so the panel's tests resolve the bare specifier here.
 *
 * The panel's *types* still come from the real package (it is a dev
 * dependency, and `tsc` checks every prop against its declarations), so this
 * file only has to reproduce the DOM contract the tests query. Each component
 * below mirrors the published implementation, including where a prop lands:
 * `Input` puts `className` on its wrapper and spreads the input attributes
 * onto the native input, exactly as the real one does.
 *
 * Keep this in step with the package when a primitive is added or its markup
 * changes; a divergence here shows up as a green test over a broken panel.
 */

import * as React from 'react'

export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'toolbar'
export type TagTone = 'outline' | 'solid' | 'neutral' | 'quiet' | 'success' | 'info' | 'warning' | 'danger'
export type StateDotState = 'done' | 'warning' | 'ongoing' | 'error' | 'idle'

interface LabelledProps {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  disabled?: boolean
  title?: string
  className?: string
}

/** Real: `label` wrapping a native checkbox plus the visible copy. */
export function Checkbox({ checked, onChange, label, disabled = false, title, className }: LabelledProps): React.JSX.Element {
  return (
    <label className={className} title={title}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={event => { onChange(event.target.checked) }} />
      <span>{label}</span>
    </label>
  )
}

/** Real: a `role="switch"` button that owns its own `aria-label`. */
export function Switch({ checked, onChange, label, disabled = false, title, className }: LabelledProps): React.JSX.Element {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={title}
      disabled={disabled}
      className={className}
      onClick={() => { onChange(!checked) }}
    />
  )
}

/** Real: `<span data-tone>`; the tone drives the palette, never the geometry. */
export function Tag({ tone = 'outline', className, children }: { tone?: TagTone; className?: string; children?: React.ReactNode }): React.JSX.Element {
  return <span className={className} data-tone={tone}>{children}</span>
}

/** Real: a decorative status glyph; the state drives its colour only. */
export function StateDot({ state, size, className }: { state: StateDotState; size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-state={state} data-size={size} aria-hidden="true" />
}

export const Button = React.forwardRef(function Button(
  { variant = 'ghost', size = 'md', icon, className, children, ...rest }:
  { variant?: ButtonVariant; size?: 'md' | 'sm'; icon?: React.ReactNode; className?: string; children?: React.ReactNode }
  & React.ButtonHTMLAttributes<HTMLButtonElement>,
  ref: React.Ref<HTMLButtonElement>,
): React.JSX.Element {
  return (
    <button ref={ref} type="button" className={className} data-variant={variant} data-size={size} {...rest}>
      {icon != null && <span>{icon}</span>}
      {children}
    </button>
  )
})

/** Real: `className` lands on an inline-flex wrapper; the attributes land on the input. */
export const Input = React.forwardRef(function Input(
  { icon, className, ...rest }: { icon?: React.ReactNode; className?: string } & React.InputHTMLAttributes<HTMLInputElement>,
  ref: React.Ref<HTMLInputElement>,
): React.JSX.Element {
  return (
    <span className={className}>
      {icon != null && <span>{icon}</span>}
      <input ref={ref} {...rest} />
    </span>
  )
})

/**
 * Real: a `Modal` carrying a warning, an acknowledgement checkbox, and the
 * Cancel/Confirm footer; the confirm stays disabled until the box is ticked.
 * This double omits the portal and the mask, which jsdom cannot assert on
 * anyway, and keeps the parts a test drives: the checkbox and the two actions.
 */
export function RiskConfirmation({ open, title, description, acknowledgeLabel, cancelLabel, confirmLabel, acknowledged, disabled = false, onAcknowledgedChange, onCancel, onConfirm }: {
  open: boolean
  title: string
  description: string
  acknowledgeLabel: string
  cancelLabel: string
  closeLabel: string
  confirmLabel: string
  acknowledged: boolean
  disabled?: boolean
  onAcknowledgedChange: (acknowledged: boolean) => void
  onCancel: () => void
  onConfirm: () => void
}): React.JSX.Element | null {
  if (!open) return null
  return (
    <div role="dialog" aria-label={title}>
      <p>{description}</p>
      <label>
        <input
          type="checkbox"
          checked={acknowledged}
          disabled={disabled}
          onChange={event => { onAcknowledgedChange(event.currentTarget.checked) }}
        />
        <span>{acknowledgeLabel}</span>
      </label>
      <button type="button" onClick={onCancel}>{cancelLabel}</button>
      <button type="button" disabled={disabled || !acknowledged} onClick={onConfirm}>{confirmLabel}</button>
    </div>
  )
}

export interface SegmentedControlOption<Value extends string> {
  value: Value
  label: string
  disabled?: boolean
  title?: string
}

/** Real: a `role="tablist"` of `role="tab"` buttons carrying `aria-selected`. */
export function SegmentedControl<Value extends string>({ id, value, options, onChange, label, disabled = false, className }: {
  id: string
  value: Value
  options: readonly SegmentedControlOption<Value>[]
  onChange: (next: Value) => void
  label: string
  disabled?: boolean
  className?: string
}): React.JSX.Element {
  return (
    <div role="tablist" aria-label={label} className={className}>
      {options.map(option => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            id={`${id}-${option.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`${id}-${option.value}-panel`}
            tabIndex={active ? 0 : -1}
            disabled={disabled || option.disabled === true}
            title={option.title}
            onClick={() => { if (!active) onChange(option.value) }}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

/** Real: a portal root with a labelled dialog, backdrop, a scrollable content region and a footer. */
export function Modal({ open, onClose, title, closeLabel, description, children, footer, className, contentClassName }: {
  open: boolean
  onClose: () => void
  title: string
  closeLabel: string
  description?: string
  children?: React.ReactNode
  footer?: React.ReactNode
  className?: string
  contentClassName?: string
  headless?: boolean
  backdropBlur?: boolean
  shortcutModal?: boolean
  tone?: 'default' | 'danger'
}): React.JSX.Element | null {
  if (!open) return null
  return (
    <div role="presentation">
      <div aria-hidden="true" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className={className}>
        <div className={contentClassName}>
          <div>
            <h2>{title}</h2>
            <button type="button" aria-label={closeLabel} onClick={onClose}>{closeLabel}</button>
          </div>
          {description !== undefined && description !== '' ? <p>{description}</p> : null}
          {children !== undefined ? <div>{children}</div> : null}
        </div>
        {footer !== undefined ? <div>{footer}</div> : null}
      </div>
    </div>
  )
}

/** Real: decorative 16px outline glyphs; the panel supplies size and colour. */
export function IconPlusOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="plus" data-size={size} aria-hidden="true" />
}

export function IconRefreshOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="refresh" data-size={size} aria-hidden="true" />
}

export function IconCloseOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="close" data-size={size} aria-hidden="true" />
}

export function IconCopyOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="copy" data-size={size} aria-hidden="true" />
}

export function IconEditOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="edit" data-size={size} aria-hidden="true" />
}

export function IconPlayOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="play" data-size={size} aria-hidden="true" />
}

export function IconLinkOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="link" data-size={size} aria-hidden="true" />
}

export function IconSettingsOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="settings" data-size={size} aria-hidden="true" />
}

export function IconTrashOutlineRegular({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="trash" data-size={size} aria-hidden="true" />
}

export function IconChevronLeftOutlineMedium({ size = 16, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-icon="chevron-left" data-size={size} aria-hidden="true" />
}

export function PluginArtworkDefault({ size = 36, className }: { size?: number; className?: string }): React.JSX.Element {
  return <span className={className} data-artwork="default" data-size={size} aria-hidden="true" />
}

export function Pill({ active = false, className, children, onClick, ...rest }: {
  active?: boolean
  className?: string
  children?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
} & React.ButtonHTMLAttributes<HTMLButtonElement>): React.JSX.Element {
  return (
    <button type="button" className={className} data-active={active} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

export function Tooltip({ label, children }: {
  label: string
  shortcutKeys?: readonly string[]
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  delayMs?: number
  focusDelayMs?: number
  gap?: number
  disabled?: boolean
  portal?: boolean
  maxWidth?: number
  openOnClick?: boolean
  onlyWhenClipped?: boolean
  children: React.ReactElement
}): React.JSX.Element {
  return <span data-tooltip={label}>{children}</span>
}
