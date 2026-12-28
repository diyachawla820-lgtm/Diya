import PlaceholderImage from '@/components/shared/PlaceholderImage'

interface MoodBoardCardProps {
  title: string
  image: string | null
}

export default function MoodBoardCard({ title, image }: MoodBoardCardProps) {

  return (
    <div className="group shrink-0 w-[85vw] md:w-[640px]">
      <div className="rounded-2xl bg-linear-to-br from-amber-400 via-yellow-300 to-orange-500 p-1 shadow-md shadow-orange-900/15 md:p-1.5">
        <div className="overflow-hidden rounded-xl border-2 border-cream">
          <PlaceholderImage
            label={`Mood Board,${title}`}
            src={image}
            icon="🎨"
            className="w-full aspect-video"
          />
        </div>
      </div>
      <h4 className="font-serif text-lg font-bold text-charcoal mt-3">{title}</h4>
    </div>
  )
}
