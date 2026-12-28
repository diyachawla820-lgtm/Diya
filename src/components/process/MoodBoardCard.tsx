import PlaceholderImage from '@/components/shared/PlaceholderImage'

interface MoodBoardCardProps {
  title: string
  image: string | null
}

export default function MoodBoardCard({ title, image }: MoodBoardCardProps) {

  return (
    <div className="group shrink-0 w-[85vw] md:w-[640px]">
      <div className="rounded-xl bg-linear-to-br from-amber-400 via-yellow-300 to-orange-500 p-px">
        <PlaceholderImage
          label={`Mood Board,${title}`}
          src={image}
          icon="🎨"
          className="w-full aspect-video rounded-[calc(var(--radius-xl)-1px)]"
        />
      </div>
      <h4 className="font-serif text-lg font-bold text-charcoal mt-3">{title}</h4>
    </div>
  )
}
