import { useCallback, useEffect, useRef, useState } from 'react'

const PROFILE_SRC = `${import.meta.env.BASE_URL}follow/xiaohongshu-profile.jpg`
const QR_SRC = `${import.meta.env.BASE_URL}follow/xiaohongshu-qr.jpg`

const PREVIEW_W = 240

export function FollowFlipCard() {
  const [flipped, setFlipped] = useState(false)
  const [preview, setPreview] = useState<{ top: number; left: number } | null>(
    null,
  )
  const sceneRef = useRef<HTMLButtonElement>(null)

  const placePreview = useCallback(() => {
    const el = sceneRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const gap = 12
    let left = r.right + gap
    if (left + PREVIEW_W > window.innerWidth - 12) {
      left = Math.max(12, r.left - gap - PREVIEW_W)
    }
    const height = PREVIEW_W * (1347 / 987)
    let top = r.bottom - height
    if (top < 12) top = 12
    if (top + height > window.innerHeight - 12) {
      top = Math.max(12, window.innerHeight - 12 - height)
    }
    setPreview({ top, left })
  }, [])

  const showPreview = useCallback(() => {
    placePreview()
  }, [placePreview])

  const hidePreview = useCallback(() => {
    setPreview(null)
  }, [])

  useEffect(() => {
    if (!preview) return
    const onScroll = () => placePreview()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
    }
  }, [preview, placePreview])

  const src = flipped ? QR_SRC : PROFILE_SRC

  return (
    <div className="follow-flip">
      <button
        ref={sceneRef}
        type="button"
        className={'follow-flip-scene' + (flipped ? ' is-flipped' : '')}
        onClick={() => setFlipped((v) => !v)}
        onMouseEnter={showPreview}
        onMouseLeave={hidePreview}
        onFocus={showPreview}
        onBlur={hidePreview}
        aria-label={flipped ? '点击翻回主页卡片' : '点击查看小红书二维码'}
        title="点击翻转"
      >
        <span className="follow-flip-inner">
          <img
            className="follow-flip-face follow-flip-front"
            src={PROFILE_SRC}
            alt=""
            draggable={false}
          />
          <img
            className="follow-flip-face follow-flip-back"
            src={QR_SRC}
            alt=""
            draggable={false}
          />
        </span>
      </button>
      {preview ? (
        <div
          className="follow-flip-preview"
          style={{ top: preview.top, left: preview.left }}
          aria-hidden="true"
        >
          <img src={src} alt="" />
        </div>
      ) : null}
      <p className="follow-flip-caption">图美 AI</p>
    </div>
  )
}
