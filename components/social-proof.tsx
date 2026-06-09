import Image from 'next/image'

const avatars = [
  '/avatars/user-1.png',
  '/avatars/user-2.png',
  '/avatars/user-3.png',
  '/avatars/user-4.png',
  '/avatars/user-5.png',
  '/avatars/user-6.png',
]

export function SocialProof() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center -space-x-3">
        {avatars.map((src, i) => (
          <span
            key={src}
            className="relative inline-block size-9 overflow-hidden rounded-full border-2 border-background bg-secondary"
            style={{ zIndex: avatars.length - i }}
          >
            <Image
              src={src || '/placeholder.svg'}
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        <span className="font-heading font-bold text-foreground">15M+ users</span>{' '}
        reached across product and systems work
      </p>
    </div>
  )
}
