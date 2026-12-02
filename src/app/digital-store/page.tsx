import Link from 'next/link'

export const metadata = {
  title: 'Digital Store | Ibrahim’s Top Picks',
  description: 'Creator toolkits, AI workflow playbooks and printable planners.',
  alternates: { canonical: '/digital-store/' },
}

const groupings = [
  { title: 'Create and market', products: [
    ['Pinterest to Profit System', 'A publishing roadmap, niche research checklist, prompts and Canva pin templates. For creators using Pinterest and Canva.', 'dcmqsv', 'pinterest-to-profit-system', '/images/DIGITAL-P2P-COVER.jpg'],
  ] },
  { title: 'Organize your work', products: [
    ['AI Automation Playbook', 'Workflow examples and setup guidance for routine business tasks. Tools and accounts depend on the workflow.', 'hlzlnf', 'ai-automation-playbook', '/images/DIGITAL-AI-AUTOMATION.jpg'],
  ] },
  { title: 'Plan and track', products: [
    ['ADHD Command Center', 'A 19-page printable planner with daily planning, habit tracking and reset pages. Requires a PDF viewer.', 'adhd-planner', 'adhd-planner-printable', '/images/etsy/adhd-hero.jpg'],
    ["Migraine & Headache Tracker", "A printable log for recording headaches, timing and notes to discuss with a clinician. Requires a PDF viewer.", "migraine-tracker", "migraine-tracker-printable", "/images/etsy/migraine-hero.jpg"],
  ] },
]

export default function DigitalStore() {
  return (
    <section className="brand-frame brand-section brand-page">
      <h1>Digital store</h1>
      <p className="brand-intro">Choose a toolkit for the work you want to do. Check the Gumroad listing for current price and download details.</p>
      <nav className="brand-index" aria-label="Digital store categories">{groupings.map(group => <a key={group.title} href={`#${group.title.replaceAll(' ', '-')}`}>{group.title}</a>)}</nav>
      {groupings.map(group => (
        <section className="catalog-group" key={group.title} id={group.title.replaceAll(' ', '-')}>
          <h2>{group.title}</h2>
          <div className="catalog-grid">{group.products.map(([title, description, listing, guide, image]) => (
            <article className="catalog-card" key={listing}>
              <img src={image} alt={`${title} cover`} width="640" height="480" loading="lazy" />
              <div className="catalog-copy">
                <h3>{title}</h3><p>{description}</p>
                <div className="brand-actions">
                  <a className="brand-button" href={`https://naveedster65.gumroad.com/l/${listing}`}>View on Gumroad</a>
                  <Link className="brand-inline" href={`/blog/${guide}/`}>Read the guide</Link>
                </div>
              </div>
            </article>
          ))}</div>
        </section>
      ))}
    </section>
  )
}
