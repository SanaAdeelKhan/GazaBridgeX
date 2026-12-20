// frontend/src/data/blog.js
// Posts can use either:
//  - content: string (paragraphs separated by blank lines), or
//  - content: array of blocks: { type: 'p' | 'h2' | 'ul', text | items }
// Inline markup inside block text: [text](/path) = link, [n] = footnote to sources[n-1], **bold**.
// Optional per-post SEO fields: metaTitle (without "| GazaBridge"), metaDescription, ogImage.
export const blogPosts = [
  {
    id: 4,
    slug: 'genesis-of-gazabridge-connecting-classrooms',
    title: 'The Genesis of GazaBridge: Connecting Classrooms Beyond Physical Borders',
    metaTitle: 'The Story of GazaBridge: Connecting Classrooms Beyond Borders',
    metaDescription: 'The story behind GazaBridge — how a volunteer-driven platform was built to ensure Palestinian students maintain uninterrupted access to education and skills.',
    excerpt: 'I never set out to build an app. GazaBridge began with a post, and a wish to make it easier for strangers around the world to teach students in Gaza.',
    author: 'Sana Adeel, Founder of GazaBridge',
    authorName: 'Sana Adeel',
    authorUrl: 'https://www.linkedin.com/in/engr-sana-adeel-a1860ab1/',
    date: '2026-12-21',
    readTime: '5 min read',
    image: '🌉',
    ogImage: null,
    content: [
      { type: 'p', text: 'I never set out to build an app. I want to say that first, because the truth is that GazaBridge was not my idea. It began with a post.' },
      { type: 'p', text: 'I am an engineer and AI developer in Karachi, and I had taken part in hackathons, building apps for competitions. For a long time I believed that people in Gaza simply had no access to the world. Then I came across a post in which Palestinian students were asking for mentors in English, IELTS, and many other subjects, and people from all over the world were answering, offering their time and knowledge. The need was already being met by kind strangers. What was missing was a simple place to organize it all. I only wanted to make that process easier. The GazaBridge initiative grew out of that wish.' },
      { type: 'p', text: 'I never planned any of this, and I feel humbled and grateful that this work found me. Mir joined me soon afterwards as co-founder, and many volunteers have joined since.' },

      { type: 'h2', text: 'Why GazaBridge Was Founded: Education Cannot Wait' },
      { type: 'p', text: 'The hunger for knowledge among Palestinians is the reason GazaBridge exists.' },
      { type: 'p', text: 'This is not a figure of speech. Palestine has one of the highest literacy rates in the region: about 98% of adults, and over 99% of young people, according to the latest data.[2] The Palestinian Central Bureau of Statistics reports that illiteracy in Gaza was 1.9% in 2023, and that illiteracy across Palestine fell by 84% over two decades.[1] Education is deeply valued here.' },
      { type: 'p', text: "At the same time, the damage to that education has been immense. UNESCO estimates that more than 95% of Gaza's higher education campuses have been severely damaged or destroyed since October 2023,[4] and a 2026 report by Friends of Palestinian Universities counts at least 1,372 university students and 246 academics killed.[3] Hundreds of thousands of schoolchildren have also lost access to learning. (Figures vary by source and date, so we cite them rather than claim certainty.)" },
      { type: 'p', text: 'Yet people keep learning, and keep finding ways to rebuild, even with almost nothing. They make bricks from rubble,[5] and they build solar-powered water purifiers from whatever materials they can find.[6] What struck me most was their hunger to learn, and the smiles of people who refuse to lose hope even while grieving what they have lost. I could not have imagined that level of grace until I saw it. It is the reason I believe education cannot wait.' },

      { type: 'h2', text: 'The Philosophy of Community-Led, Peer-to-Peer Learning' },
      { type: 'p', text: 'GazaBridge is not a charity that hands things down. It is a community that learns sideways.' },
      { type: 'p', text: 'Our approach rests on a few beliefs:' },
      { type: 'ul', items: [
        '**Dignity first.** Students are partners and future colleagues, not recipients.',
        '**Learning is stronger together.** Peer-to-peer learning, mentorship, and shared practice build confidence that a single course cannot.',
        '**Free should mean free.** Free education for Gaza only matters if the barriers around it, such as cost, language, and access, come down too.',
        '**Volunteers are the engine.** Engineers, designers, counsellors, SEO specialists, and community organizers have given their time because they believe in the mission. Everything we have built exists because of them.',
      ] },
      { type: 'p', text: 'That is the same spirit we saw in that first post: strangers across the world showing up to teach. We have simply tried to give it a home.' },

      { type: 'h2', text: 'Overcoming Technical Bottlenecks: Building Accessible Software' },
      { type: 'p', text: 'Building for learners in Gaza means building for hard conditions. Connections drop. Devices are shared or older. Bandwidth is precious. We cannot assume a fast laptop and a stable connection, so we design as though the opposite is true.' },
      { type: 'p', text: 'In practice that means:' },
      { type: 'ul', items: [
        'Lightweight, fast-loading pages that respect limited data.',
        'Interfaces that work on phones, because for many students a phone is the only screen.',
        'Clear, simple design so a first-time visitor can find help without a tutorial.',
        '**Continuous iteration.** Our frontend has gone through a full rebuild as we learned what was confusing, slow, or simply not working.',
      ] },
      { type: 'p', text: 'We have not solved every problem, and we will be honest about that. Every limitation we find becomes a task for our volunteer engineers, and every piece of feedback from a student makes the platform a little more useful.' },
      { type: 'p', text: 'The challenge that still weighs on me most is knowing how learning is actually going. Once a student and a mentor connect, they usually move to whichever platform they find easiest for communication, and that makes sense. But it means we have no course outline and no view of what is being taught. We do have a course section, yet mentors rarely fill it in, so progress is invisible to us. Today we check in by reaching out to volunteers and learners one by one, and we know that cannot reach everyone. We have not solved this yet. Finding a gentle way to follow progress, one that respects how people already prefer to communicate and adds no burden to our volunteers, is the next thing we want to get right.' },

      { type: 'h2', text: 'The Vision for 2026 and Beyond: From Mentorship to Sustainable Careers' },
      { type: 'p', text: 'GazaBridge is only a starting point. We want it to be open to anyone, anywhere, who is hungry for knowledge, and to help them go further: with scholarships, with jobs, and with the mentorship that connects the two.' },
      { type: 'p', text: 'Our direction includes:' },
      { type: 'ul', items: [
        '**Deeper mentorship** that moves students from learning a skill to using it professionally.',
        '**Scholarship guidance,** so learners know what is available and how to apply.',
        '**Job and opportunity matching** that connects Palestinian talent with remote employers who value their abilities.',
        '**Wellbeing support,** because learning and working are hard when you are carrying so much. Counselling from volunteer professionals is part of how we care for our community.',
        '**Stronger partnerships** with NGOs, educators, and employers who want to hire, teach, or fund responsibly.',
      ] },
      { type: 'p', text: 'We want a student to be able to start with a question and, in time, finish with a career.' },

      { type: 'h2', text: 'Join the Bridge' },
      { type: 'p', text: 'Behind every number is a student, a mentor, and a volunteer who chose to help. If this story resonates with you, whether you are a journalist, a partner organization, a supporter, or someone who believes in access to education:' },
      { type: 'ul', items: [
        'Meet the people building this at [/about](/about).',
        'Read our full manifesto at [/mission](/mission).',
      ] },
      { type: 'p', text: 'Education cannot wait. Thank you for helping us carry it forward.' },
    ],
    sources: [
      { label: 'Palestinian Central Bureau of Statistics, International Literacy Day releases (2023 and 2024)', url: 'https://www.pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_Literacy2024E.pdf' },
      { label: 'Literacy rate data, Palestine, 2024', url: 'https://www.theglobaleconomy.com/Palestine/Literacy_rate/' },
      { label: 'Times Higher Education, "Gaza\'s destroyed universities must be rebuilt by Palestinians," June 2026', url: 'https://www.timeshighereducation.com/news/gazas-destroyed-universities-must-be-rebuilt-palestinians' },
      { label: 'UNESCO estimate on higher education campuses', url: 'https://www.surinametimes.com/artikel/islamic-university-of-gaza-resumes-classes-on-site-amid-israeli-destruction' },
      { label: 'Rubble recycling, AP/VOA', url: 'https://learningenglish.voanews.com/a/rubble-brings-opportunity-risk-in-gaza/6396001.html' },
      { label: 'Solar water purification, AFP', url: 'https://arynews.tv/gaza-engineer-make-saltwater-drinkable/' },
    ],
  },
  {
    id: 1,
    slug: 'digital-skills-in-gaza',
    title: 'The Importance of Digital Skills in Gaza',
    excerpt: 'Discover how digital education is transforming lives and creating new opportunities for people in Gaza.',
    content: `In today's interconnected world, digital skills have become essential for economic participation and personal growth. For the people of Gaza, where traditional employment opportunities are limited, digital skills offer a lifeline to the global economy.

The digital economy has created unprecedented opportunities for remote work, freelancing, and entrepreneurship. By learning skills like web development, graphic design, digital marketing, and data analysis, individuals in Gaza can access job markets worldwide without leaving their communities.

At GazaBridge, we've witnessed countless success stories. Ahmed, a 24-year-old from Gaza City, learned web development through our platform and now works remotely for a European tech company. Sara, a mother of three, turned her design hobby into a thriving freelance career serving clients across the Middle East.

The impact extends beyond individual success. When one person learns digital skills, they often teach others, creating a ripple effect of knowledge sharing. Families become more financially stable, and communities grow stronger.

Education has always been highly valued in Gaza. By combining this cultural appreciation for learning with practical digital skills training, we can help build a more resilient and prosperous future. The barriers of geography and political circumstances can be overcome through the power of technology and human connection.

We invite volunteers worldwide to join our mission. Whether you can teach coding for two hours a week or help someone improve their English, your contribution makes a real difference. Together, we're building bridges to opportunity, one skill at a time.`,
    author: 'Sana Adeel',
    date: '2026-06-25',
    readTime: '5 min read',
    image: '🌍',
  },
  {
    id: 2,
    slug: 'gazabridge-story',
    title: 'The Story Behind GazaBridge: Building Bridges Through Education',
    excerpt: 'Learn about how GazaBridge started and our mission to connect volunteers with learners in Gaza.',
    content: `GazaBridge was born from a simple yet powerful idea: that education should transcend borders and that everyone deserves the opportunity to build a better future.

Our founder, Sana Adeel, recognized a critical gap. While there were thousands of talented people in Gaza eager to learn digital skills, they lacked access to structured training and mentorship. At the same time, countless professionals worldwide wanted to help but didn't know how to connect meaningfully.

The solution was GazaBridge — a platform that makes these connections possible. We launched with a small team of five passionate individuals who believed in the power of community-driven education. Sana Adeel (Founder) and Mir Sadat Bin Rakib (Co-Founder) provided the vision. Uzair Waseem built the robust backend systems. Saja created the beautiful, intuitive interface. Zohaib Adnan ensured we could reach those who needed us most.

What sets GazaBridge apart is our commitment to keeping everything free forever. We believe that financial barriers should never prevent someone from learning. Our volunteers are motivated by the desire to make a difference, not by profit.

The platform works simply: Volunteers create profiles listing their skills and availability. Seekers post requests describing what they want to learn. The platform facilitates connections, and learning happens through messages, video calls, and WhatsApp groups.

Since our launch, we've connected thousands of learners with mentors across dozens of countries. The results speak for themselves — 85% of our learners report improved job prospects, and many have secured remote work opportunities.

But our mission is far from complete. We envision a world where every person in Gaza has access to quality digital education and the opportunity to build a sustainable career. With every volunteer who joins and every learner who succeeds, we move closer to that vision.

Join us in building bridges. Whether you can teach, learn, or simply spread the word, you're part of this story.`,
    author: 'Mir Sadat Bin Rakib',
    date: '2026-03-15',
    readTime: '4 min read',
    image: '🌉',
  },
  {
    id: 3,
    slug: 'volunteer-impact',
    title: 'How Volunteers Are Changing Lives in Gaza',
    excerpt: 'Real stories of volunteers who are making a difference by sharing their digital skills.',
    content: `Every day, volunteers from around the world log into GazaBridge and change someone's life. It sounds dramatic, but it's true. A one-hour coding session, a CV review, or English practice conversation can open doors that were previously closed.

Take Maria, a web developer from Spain. She volunteers three hours every week teaching HTML and CSS to beginners in Gaza. "I was looking for a way to use my skills meaningfully," she says. "GazaBridge made it easy. I can see the progress my students make, and it's incredibly rewarding."

Then there's John, a marketing professional from Canada. He helps small business owners in Gaza develop digital marketing strategies. "These entrepreneurs have amazing ideas but lack the digital presence to reach customers. I help them change that," he explains.

The beauty of the platform is its flexibility. Volunteers set their own schedules. Some dedicate several hours weekly, while others contribute when they can. What matters is consistency and genuine desire to help.

For the learners, the impact is transformative. Fatima, a 22-year-old from Khan Younis, learned graphic design through GazaBridge. "I never thought I could have a career in design," she shares. "Now I have clients from five different countries. My volunteer mentor believed in me when I didn't believe in myself."

These connections often extend beyond skill transfer. Volunteers and learners share cultural exchanges, form friendships, and build lasting professional networks. Many volunteers say they learn as much from the experience as they teach.

The volunteer community is diverse — developers, designers, marketers, data scientists, writers, and more. Some are experienced professionals; others are students eager to share what they know. What unites them is a commitment to making education accessible.

If you're considering volunteering, know this: your skills are valuable, and your time matters. Even one hour a week can make a difference. You don't need to be an expert — you just need to be willing to help.`,
    author: 'Sana Adeel',
    date: '2026-05-20',
    readTime: '6 min read',
    image: '🤝',
  },
];