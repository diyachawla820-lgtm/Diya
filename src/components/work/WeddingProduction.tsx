import FadeInOnScroll from '@/components/shared/FadeInOnScroll'
import StatsCounter from './StatsCounter'
import { useLightbox } from '@/components/shared/LightboxContext'
import { weddingStats, weddingPhotos } from '@/data/projects'

export default function WeddingProduction() {
  const { open } = useLightbox()

  return (
    <div className="py-24 md:py-32 bg-wedding">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInOnScroll>
          <span className="text-gold font-semibold text-sm uppercase tracking-widest mb-3 block">
            Featured Project
          </span>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            A Three-Day Wedding Celebration
          </h3>
          <p className="text-muted text-lg max-w-2xl mb-16">
            Coordinating 23 vendor teams across three days of ceremonies and celebrations for more than 500 guests.
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll>
          <StatsCounter stats={weddingStats} />
        </FadeInOnScroll>

        <div className="mt-20">
          <FadeInOnScroll>
            <h4 className="font-serif text-2xl font-bold text-charcoal mb-8 text-center">
              Scenes from the Celebration
            </h4>
          </FadeInOnScroll>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {weddingPhotos.map(({ title, image, position }) => (
              <button
                key={image}
                type="button"
                onClick={() => open(image, title)}
                className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
                aria-label={`Enlarge photo: ${title}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                    style={{ objectPosition: position }}
                  />
                </div>
                <span className="block px-5 py-4 font-semibold text-charcoal">{title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
