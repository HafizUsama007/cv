import { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa6'
import { BsOpenai } from 'react-icons/bs'
import {
  SiExpress,
  SiFirebase,
  SiGithub,
  SiJavascript,
  SiLangchain,
  SiMdx,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiAnthropic,
  SiPostgresql,
  SiReact,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWordpress,
  SiZapier,
  SiZod
} from 'react-icons/si'
import { cn } from '@/lib/utils'

type StackItem = {
  name: string
  icon: IconType
  color?: string
}

// Enough copies per row that the doubled track (the -50% keyframe shifts by
// half its width) always stays wider than the viewport, even on ultrawide
// monitors — otherwise the track runs out of icons before it loops and a
// blank gap flashes at the end of each cycle.
const MARQUEE_REPEAT = 10

const rows: {
  items: StackItem[]
  direction: 'normal' | 'reverse'
  duration: number
}[] = [
  {
    direction: 'normal',
    duration: 190,
    items: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', icon: SiExpress },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'MDX', icon: SiMdx }
    ]
  },
  {
    direction: 'reverse',
    duration: 160,
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'OpenAI', icon: BsOpenai },
      { name: 'Anthropic', icon: SiAnthropic },
      { name: 'LangChain', icon: SiLangchain, color: '#1C3C3C' },
      { name: 'Zod', icon: SiZod, color: '#3E67B1' },
      { name: 'Vercel', icon: SiVercel }
    ]
  },
  {
    direction: 'normal',
    duration: 220,
    items: [
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
      { name: 'Zapier', icon: SiZapier, color: '#FF4A00' },
      { name: 'WordPress', icon: SiWordpress, color: '#21759B' }
    ]
  }
]

function Tile({ name, icon: Icon, color }: StackItem) {
  return (
    <div className='group relative flex shrink-0 items-center justify-center'>
      <div className='flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-muted/30 transition-colors group-hover:border-foreground/30 group-hover:bg-muted/60 sm:h-20 sm:w-20'>
        <Icon
          className='h-7 w-7 text-foreground/80 sm:h-8 sm:w-8'
          style={color ? { color } : undefined}
          aria-hidden
        />
      </div>
      <span className='pointer-events-none absolute -bottom-7 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[10px] font-medium text-background opacity-0 transition-opacity duration-150 group-hover:opacity-100'>
        {name}
      </span>
    </div>
  )
}

export default function TechStack() {
  return (
    <section className='relative animate-fade-up pb-24 [animation-delay:100ms]'>
      <div className='mx-auto max-w-xl text-center'>
        <span className='inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur'>
          Tech Stack
        </span>

        <h2 className='mt-5 font-serif text-3xl font-bold leading-tight sm:text-4xl'>
          Expertise across{' '}
          <span className='text-emerald-700 dark:text-emerald-400'>
            modern technologies
          </span>{' '}
          &amp;
          frameworks
        </h2>

        <p className='mt-4 text-sm font-light leading-relaxed text-muted-foreground'>
          Building scalable solutions with tools spanning full-stack web, AI
          &amp; LLM engineering, and cloud infrastructure.
        </p>
      </div>

      <div className='relative left-1/2 mt-10 w-screen -translate-x-1/2 [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]'>
        {rows.map((row, i) => (
          <div key={i} className='overflow-x-hidden overflow-y-visible pb-10'>
            <div
              className={cn(
                'flex w-max gap-3 hover:[animation-play-state:paused] motion-reduce:animate-none',
                row.direction === 'normal'
                  ? 'animate-marquee'
                  : 'animate-marquee-reverse'
              )}
              style={
                {
                  '--marquee-duration': `${row.duration}s`
                } as React.CSSProperties
              }
            >
              {Array.from({ length: MARQUEE_REPEAT }, () => row.items)
                .flat()
                .map((item, idx) => (
                  <Tile key={`${item.name}-${idx}`} {...item} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
