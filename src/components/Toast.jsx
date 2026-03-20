export default function Toast({ msg, type, show }) {
  return (
    <div style={{
      position: 'fixed', bottom: 20, left: '50%',
      transform: `translateX(-50%) translateY(${show ? 0 : 80}px)`,
      background: type === 'err' ? 'var(--red)' : type === 'ok' ? 'var(--green)' : 'var(--text)',
      color: 'white', padding: '9px 18px', borderRadius: 24, fontSize: 13,
      fontWeight: 500, zIndex: 1000, transition: 'transform 0.3s', whiteSpace: 'nowrap', pointerEvents: 'none'
    }}>{msg}</div>
  )
}
