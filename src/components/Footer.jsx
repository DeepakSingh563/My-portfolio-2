import { PROFILE } from '../constants'
import { useSmoothScroll } from '../context/SmoothScrollContext'

export default function Footer() {
  const { scrollTo } = useSmoothScroll()

  const scrollToTop = () => {
    scrollTo(0)
  }

  return (
    <footer className="bg-bg border-t border-border py-10 px-6 sm:px-12 text-text-secondary font-mono text-sm">
      <div className="container-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-white font-bold tracking-wide">{PROFILE.fullName}</span> // <span className="text-neutral-400">{PROFILE.title}</span>
        </div>

        <div className="flex items-center gap-8 font-semibold">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200">
            GITHUB
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200">
            LINKEDIN
          </a>
          <button
            onClick={scrollToTop}
            className="text-white hover:text-accent-cyan uppercase cursor-pointer transition-colors duration-200 active:scale-[0.98]"
          >
            [ BACK TO TOP ↑ ]
          </button>
        </div>
      </div>
    </footer>
  )
}
