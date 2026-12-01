const QR_SRC = `${import.meta.env.BASE_URL}follow/xiaohongshu-qr.svg`
const PROFILE_URL = 'http://xhslink.com/m/ZxzeIUlz2F'

export function FollowQrCard() {
  return (
    <a
      className="follow-qr"
      href={PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="在小红书关注 图美 AI"
    >
      <span className="follow-qr-frame">
        <img src={QR_SRC} alt="图美 AI 小红书二维码" />
      </span>
      <span className="follow-qr-text">
        <span className="follow-qr-title">小红书</span>
        <span className="follow-qr-sub">图美 AI</span>
      </span>
    </a>
  )
}
