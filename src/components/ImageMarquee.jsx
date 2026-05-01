
const row1 = [

  { src: '/BIRUNGA2.jpg', alt: 'Client 1' },
  { src: '/ELITE.jpg', alt: 'Client 2' },
  { src: '/JC-removebg-preview.png', alt: 'Client 3' },
  { src: '/KEF.jpg', alt: 'Client 4' },
  { src: '/MM-removebg-preview.png', alt: 'Client 5' },
  { src: '/MOD.jpg', alt: 'Client 6' },
  { src: '/NAKSHATHRA-removebg-preview.png', alt: 'Client 7' },
  { src: '/SHRIKARA.jpg', alt: 'Client 7' },
  { src: '/SIVA.jpg', alt: 'Client 7' },
  { src: '/DG.jpg', alt: 'Client 7' },
  { src: '/SAILORBAR.jpg', alt: 'Client 7' },  

  { src: '/assets/BIRUNGA2.jpg', alt: 'Client 1' },
  { src: '/assets/ELITE.jpg', alt: 'Client 2' },
  { src: '/src/assets/JC-removebg-preview.png', alt: 'Client 3' },
  { src: '/src/assets/KEF.jpg', alt: 'Client 4' },
  { src: '/src/assets/MM-removebg-preview.png', alt: 'Client 5' },
  { src: '/src/assets/MOD.jpg', alt: 'Client 6' },
  { src: '/src/assets/NAKSHATHRA-removebg-preview.png', alt: 'Client 7' },
  { src: '/src/assets/SHRIKARA.jpg', alt: 'Client 7' },
  { src: '/src/assets/SIVA.jpg', alt: 'Client 7' },
  { src: '/src/assets/DG.jpg', alt: 'Client 7' },
  { src: '/src/assets/SAILORBAR.jpg', alt: 'Client 7' },  

]

const row2 = [
  { src: '/MSSV.jpg',  alt: 'Client 8'  },
  { src: '/ND.jpg',  alt: 'Client 9'  },
  { src: '/PSES.jpg',  alt: 'Client 10'  },
  { src: '/SSR-removebg-preview.png', alt: 'Client 11' },
  { src: '/THUKIL2.jpg', alt: 'Client 12' },
  { src: '/SUNINDIYA-removebg-preview.png', alt: 'Client 14' },
  { src: '/HEM2.png', alt: 'Client 15' },
  { src: '/LUNEX2.webp', alt: 'Client 15' },
  { src: '/HT2.jpg', alt: 'Client 15' },
  { src: '/KAMARAJ.jpg', alt: 'Client 15' },
  { src: '/VELS.jpg', alt: 'Client 15' },



]

/* ── single marquee track ── */
function MarqueeTrack({ images, direction = 'left', speed = '35s' }) {
  // duplicate images so the loop is seamless
  const doubled = [...images, ...images]

  const animName = direction === 'left' ? 'marqueeLeft' : 'marqueeRight'

  return (
    <div
      className="flex overflow-hidden"
      style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}
    >
      <div
        className="flex gap-4 shrink-0"
        style={{ animation: `${animName} ${speed} linear infinite` }}
      >
        {doubled.map((img, i) => (
          <div
            key={i}
            className="shrink-0 w-56 h-36 rounded-sm overflow-hidden   relative group"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-90"  style={{filter:'grayscale(1)'}}
              loading="lazy"
              onError={(e) => {
                /* fallback placeholder if image not found */
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentElement.style.background = '#e8ecff'
              }}
            />
            {/* subtle overlay on hover */}
            <div className="absolute inset-0 bg-brand opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ImageMarquee({ speed = '35s' }) {
  return (
    <section className="py-16 bg-white overflow-hidden select-none">
      <style>{`
        @keyframes marqueeLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        /* pause on hover */
        .marquee-track:hover div {
          animation-play-state: paused;
        }
      `  }</style>

      {/* Optional label */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
        <div className="flex items-center gap-4">
          <p className="font-body text-xs font-semibold tracking-widest uppercase text-brand/50">
            Brands We've Worked With
          </p>
        </div>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="marquee-track mb-4">
        <MarqueeTrack images={row1} direction="left" speed={speed} />
      </div>

      {/* Row 2 — scrolls right */}
      <div className="marquee-track">
        <MarqueeTrack images={row2} direction="right" speed={speed} />
      </div>
    </section>
  )
}
