type Guide = {
  slug: string
  title: string
  topic: string
  intro: string
  steps: string[]
  destination: { href: string; label: string }
}

export const blogPosts: Guide[] = [
  {
    slug: 'pakistani-handmade-artisan-products-guide', title: 'A guide to Pakistani craft traditions', topic: 'Craft & cooking',
    intro: 'Truck art, Ajrak, mirror work and Ralli quilting use different materials and techniques. Look at the construction as well as the pattern when comparing pieces.',
    steps: ['Look for bold, layered motifs in truck art, which also appears on signboards and decorative objects.', 'Ajrak uses repeated block-printed patterns on fabric. Ask about the fibre, colour and washing instructions.', 'Mirror work uses small reflective pieces held in place with embroidery. Check how the pieces are attached.', 'Ralli quilts use patchwork or appliqué. Inspect the seams, backing and dimensions before choosing a piece.'],
    destination: { href: '/about/', label: 'About the Karachi-based shop' },
  },
  {
    slug: 'migraine-tracker-printable', title: 'What to record in a migraine diary', topic: 'Trackers & planning',
    intro: 'A migraine diary gives you a chronological record to discuss with your clinician.',
    steps: ['Record when a headache starts and ends, its severity and any symptoms you noticed.', 'Note what happened around the episode, including sleep, meals and medication you took.', 'Bring several entries to your next appointment. Treat patterns as observations rather than confirmed causes.'],
    destination: { href: '/etsy/migraine-tracker-printable/', label: 'Preview the migraine diary' },
  },
  {
    slug: 'pinterest-to-profit-system', title: 'Plan a Pinterest publishing workflow', topic: 'Creator workflows',
    intro: 'Build a repeatable way to publish pins about products and guides you own.',
    steps: ['Pick one audience and list the questions your product helps them answer.', 'Plan a week of pins with varied images and clear destination pages.', 'Compare impressions, outbound clicks and visits to identify which topics to build on.'],
    destination: { href: '/etsy/', label: 'Browse templates to promote' },
  },
  {
    slug: 'ai-solopreneur-toolkit', title: 'Build a reusable AI prompt library', topic: 'Creator workflows',
    intro: 'Start with a small set of repeatable tasks such as drafting emails, outlining content or summarizing briefs.',
    steps: ['Write the audience, source material and output format into the prompt.', 'Try it on a real example with sensitive details removed.', 'Save the version you reviewed and record what still needs a human check.'],
    destination: { href: '/digital-store/', label: 'Browse digital downloads' },
  },
  {
    slug: 'ai-automation-playbook', title: 'Scope your first business automation', topic: 'Creator workflows',
    intro: 'A routine task with clear inputs and a predictable outcome is a good first workflow to document.',
    steps: ['Record the trigger, inputs, expected result and person responsible.', 'Start with a manual run and test missing data and duplicate events.', 'Measure review time alongside time spent maintaining the workflow.'],
    destination: { href: '/etsy/client-tracker-crm-spreadsheet/', label: 'See the client tracker spreadsheet' },
  },
  {
    slug: '30-day-fat-loss-women', title: 'Plan a month of meals and activity', topic: 'Trackers & planning',
    intro: 'Use a planning page to organize meals, shopping and activity around your existing routine. Ask a qualified professional for individualized advice.',
    steps: ['Schedule the meals and activities you can reasonably fit in a typical week.', 'Prepare a shopping list and record any changes as the week unfolds.', 'Review the plan for what was practical, then adjust the next week.'],
    destination: { href: '/etsy/healthy-habits-planner/', label: 'Preview the 30-day habit planner' },
  },
  {
    slug: 'shopify-studio-store-builds', title: 'Write a brief for a Shopify build', topic: 'Shopify',
    intro: 'A clear brief helps you compare estimates and review the finished store.',
    steps: ['List your current platform, product count, markets and payment or shipping needs.', 'Identify required pages, integrations and any URLs that need redirects.', 'Agree on responsibilities, staging review and launch approval before work starts.'],
    destination: { href: '/shopify-studio/', label: 'Explore Shopify Studio' },
  },
  {
    slug: 'pcos-tracker-printable', title: 'Set up a PCOS symptom journal', topic: 'Trackers & planning',
    intro: 'A symptom journal helps you organize observations and questions for a healthcare appointment.',
    steps: ['Record dates and relevant symptoms in a consistent format.', 'Keep notes on medications or lifestyle changes you want to discuss.', 'Bring the journal to your clinician for interpretation and next steps.'],
    destination: { href: '/etsy/pcos-tracker-printable/', label: 'Preview the symptom journal' },
  },
  {
    slug: 'chronic-illness-tracker-printable', title: 'Keep a record of symptoms and flares', topic: 'Trackers & planning',
    intro: 'A simple log can help you recall what happened between appointments.',
    steps: ['Use a short daily entry for symptoms, severity and timing.', 'Record missed activities or extra support needed during a flare.', 'Summarize the entries you want to discuss before your appointment.'],
    destination: { href: '/etsy/chronic-illness-tracker/', label: 'Preview the flare tracker' },
  },
  {
    slug: 'adhd-planner-printable', title: 'Set up a daily planning page', topic: 'Trackers & planning',
    intro: 'Give appointments, priorities and completed tasks a place you can check throughout the day.',
    steps: ['Add fixed commitments first.', 'Choose a short list of priorities and write the next concrete action for each.', 'Keep a record of completed tasks and move unfinished items to a later list.'],
    destination: { href: '/etsy/adhd-planner-printable/', label: 'Preview the printable planner' },
  },
  {
    slug: '30-day-body-reset-printable', title: 'Build a simple routine tracker', topic: 'Trackers & planning',
    intro: 'A printable tracker can help you record routines and notice what fits your schedule.',
    steps: ['Choose a small set of activities you want to track.', 'Keep daily entries brief enough to maintain.', 'Review your notes each week and adapt the tracker to what you actually use.'],
    destination: { href: '/etsy/healthy-habits-planner/', label: 'Preview the habit planner' },
  },
  {
    slug: 'authentic-achar-bible-recipes', title: 'Explore South Asian achar styles', topic: 'Craft & cooking',
    intro: 'Mango, lemon, chilli and mixed-vegetable achar each have their own flavour and preparation traditions.',
    steps: ['Decide whether you want a quick accompaniment or a preserving recipe.', 'Choose a recipe for the produce and spice profile you want.', 'Follow a trusted recipe and its storage guidance, particularly for oil-based or preserved preparations.'],
    destination: { href: '/books/', label: 'Browse our planners and journals' },
  },
  {
    slug: 'fitness-coach-instagram-templates', title: 'Plan an Instagram template set for fitness coaching', topic: 'Creator workflows',
    intro: 'Use a small, consistent set of layouts for the posts you publish regularly.',
    steps: ['Choose a layout each for tips, carousels and announcements.', 'Set your colours and type in Canva and check readability at phone size.', 'Replace placeholder photos and captions before publishing.'],
    destination: { href: '/etsy/fitness-coach-instagram-templates/', label: 'Preview the Canva templates' },
  },
  {
    slug: 'spider-web-crochet-top-3-piece-bundle', title: 'What to check when buying openwork crochet', topic: 'Craft & cooking',
    intro: 'Openwork crochet can vary in drape, stretch and coverage. Check the listing details before ordering.',
    steps: ['Compare garment measurements with a similar piece you own.', 'Confirm which pieces are included and how the closures or ties adjust.', 'Check the yarn, care instructions, current stock and delivery terms with the maker.'],
    destination: { href: '/etsy/', label: 'Explore the shop' },
  },
]

export const getPost = (slug: string) => blogPosts.find(post => post.slug === slug)
