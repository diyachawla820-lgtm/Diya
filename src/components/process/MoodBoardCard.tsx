import PlaceholderImage from '@/components/shared/PlaceholderImage'

interface MoodBoardCardProps {
  title: string
  image: string | null
}

export default function MoodBoardCard({ title, image }: MoodBoardCardProps) {

  return (
    <div className="group shrink-0 w-[85vw] md:w-[640px]">
      <div className="overflow-hidden rounded-xl">
        <div className="transition-transform duration-500 group-hover:scale-[1.01]">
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
