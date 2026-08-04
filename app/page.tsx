import Intro from '@/components/intro'
import NewsletterForm from '@/components/newsletter-form'
import RecentPosts from '@/components/recent-posts'
import RecentProjects from '@/components/recent-projects'
import TechStack from '@/components/tech-stack'

export default function Home() {
  return (
    <section className='relative overflow-hidden pb-24 pt-40'>
      <div className='container max-w-3xl'>
        <Intro />

        <TechStack />

        <RecentPosts />
        <RecentProjects />

        {/* <NewsletterForm /> */}
      </div>
    </section>
  )
}
