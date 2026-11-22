import { siteConfig, type SiteConfig } from './siteConfig'

export const englishSiteConfig: SiteConfig = {
  ...siteConfig,
  social: { ...siteConfig.social, siteUrl: 'https://las44.pl/en/' },
  navigation: [
    { label: 'True story', href: '#prawdziwa-historia' },
    { label: 'About the film', href: '#o-filmie' },
    { label: 'The team', href: '#tworcy' },
    { label: 'Patrons and sponsors', href: '#patroni' },
  ],
  hero: {
    ...siteConfig.hero,
    eyebrow: 'A feature film inspired by true events',
    headline: 'The Battle of Pecynka — the first war film of its kind in Poland, told in one continuous shot.',
    description: 'During the German encirclement of Home Army soldiers in Puszcza Biała, an eighteen-year-old partisan, paralysed by moral doubt, must kill for the first time to escape and save his friend.',
  },
  story: {
    kicker: 'A story of values stronger than fear',
    heading: 'What the film is about',
    paragraphs: [
      'This is a moving story of comradeship and a friendship tested to its limits. In the brutality of war, a young man loses his childhood innocence and discovers courage he never knew he had. It is a story about enduring values: honour, loyalty and responsibility for another person. At a time when words such as sacrifice and patriotism can lose their meaning, this story recalls the values that helped shape our national identity and can still bring us together.',
    ],
  },
  trueStory: {
    heading: 'The true story',
    paragraphs: [
      'The Battle of Pecynka took place in late August 1944 between the 3rd Battalion of the Polish Home Army’s 13th Infantry Regiment and German Wehrmacht forces with supporting units. It was one of the largest and bloodiest partisan engagements of the German occupation.',
      'Deep in the Puszcza Biała forest, German units supported by armoured vehicles tightened their encirclement of Home Army soldiers. The decisive clash took place on 31 August 1944 near the Pecynka forester’s lodge. About 150 partisans under Second Lieutenant Alfred Wieczorek, known as “Tatar”, fought for several hours to break out of the encirclement.',
      'About 60 Home Army soldiers died at Pecynka, including prisoners executed by the Germans. Their sacrifice became a symbol of steadfastness and courage in the fight for Poland’s independence. The remains of soldiers buried in a mass grave near the forester’s lodge were exhumed and moved to the parish cemetery in Ostrów Mazowiecka.',
      'Two days after the battle, on 2 September 1944, German soldiers murdered 448 civilians in nearby Lipniak-Majorat. It was a reprisal for Home Army operations in the Długosiodło area.',
    ],
    quote: 'LAS 44 is an original feature film inspired by conversations with my grandfather, Jerzy Godwod, known as “Słoma”, and by his written recollections. Jerzy was a Home Army soldier who fought in the Battle of Pecynka. The film draws on his testimony and the events of August 1944, but is not a literal adaptation of his writings.',
  },
  oneTake: {
    heading: 'One continuous shot.',
    subheading: 'An unprecedented approach to a Polish feature film',
    lead: 'The film will be made as one unbroken shot',
    paragraphs: [
      ' — from the opening scene to the final moment, the camera never leaves Jerzy, following each step, emotion and choice. The audience will not watch from a safe distance; they will be there with him. They will walk beside him, hear his quickening breath, feel the tension before a shot and the weight of decisions on which lives depend. This approach, in the spirit of films such as *1917*, creates an intimate and deeply immersive experience.',
      'A film made to look like one continuous shot may seem expensive and complex, but our project is built around a simpler way of working. The story unfolds in the stark setting of a forest. Careful staging, precise planning and contemporary postproduction techniques will allow us to use the budget efficiently without losing scale or authenticity.',
    ],
    closing: 'Our ambition is to create Poland’s first feature-length war film told entirely in one continuous shot: innovative, raw and truthful.',
  },
  production: {
    heading: 'We have already taken the first step',
    makingOf: { ...siteConfig.production.makingOf, title: 'The filmmakers speak' },
  },
  budget: {
    heading: 'What we are raising funds for',
    paragraphs: [
      'We are raising funds to prepare and shoot a feature-length war film. We believe the film’s carefully planned approach can significantly reduce production costs. With thorough rehearsals and precise planning, a single continuous shot could reduce the number of filming days. Most of the action takes place in a forest, without building expensive sets, and focuses on two main characters. In selected scenes, digital effects and AI tools could reduce spending on prop weapons, explosions and pyrotechnics.',
      'We are raising funds in five stages. Development will refine the screenplay, bring in historical consultants and examine locations. Preproduction will cover casting, rehearsals, costumes and props. The next stage will secure film equipment and battle scenes; the following one will support the crew and technical work on set. The final stage will cover the cast, logistics and completion of filming.',
      'Each threshold is a cumulative fundraising total. The goal covers preparation and filming; postproduction will be funded separately. Every contribution brings us closer to a film that will save this story from being forgotten.',
    ],
  },
  creators: [
    {
      ...siteConfig.creators[0],
      role: 'Originator, cinematographer and producer',
      bio: [
        'He studied cinematography at the Łódź Film School and at the Warsaw School of Advertising. He has worked on fiction films, documentaries and commercials in Poland and abroad.',
        'Conversations with his grandfather Jerzy Godwod and his written recollections inspired Franciszek to develop an original film about young people forced to grow up by war.',
      ],
    },
    {
      ...siteConfig.creators[1],
      role: 'Producer',
      bio: ['Involved in the making of LAS 44 from the start. He is responsible for organising and coordinating the production, supporting the project’s development from its earliest stages.'],
    },
    {
      ...siteConfig.creators[2],
      role: 'Director',
      bio: [
        'A director of commercials, music videos and documentary projects. His work combines storytelling with new filmmaking techniques.',
        'His music video for Electric Light Orchestra received international recognition, including a directing award at the European Music Video Awards.',
      ],
    },
    {
      ...siteConfig.creators[3],
      role: 'Composer',
      bio: [
        'A Polish-Bulgarian composer, pianist and music producer. His work brings together orchestral, jazz and electronic sounds with influences from Slavic and Balkan folk music.',
        'He has composed music for the television series “Król” and “Belfer” and for films in the “Polish Legends” series. He has won a Berlinale film-music competition.',
      ],
    },
    {
      ...siteConfig.creators[4],
      role: 'Historical consultant · GRH Zryw',
      bio: [
        'A history enthusiast and collector specialising in the Polish resistance during the Second World War. A graduate of the War Studies University in Warsaw.',
        'Founder and chair of the Zryw Historical Reenactment Group. He received the “Proud of the Insurgents” distinction for his work commemorating the Warsaw Uprising, awarded by the social committee for its 80th anniversary.',
      ],
    },
    {
      ...siteConfig.creators[5],
      role: 'Historical consultant · GRH Zryw',
      bio: [
        'Born on 11 February 1997 in Poznań. A community activist, art dealer, collector and advocate for public history. He specialises in the insignia of Polish Underground State units. His interests also include military decorations, wartime memorabilia, the Polish Armed Forces in the West and the material heritage of the Second World War.',
        'Deputy chair of the Zryw Historical Reenactment Group.',
      ],
    },
  ],
  partners: {
    heading: 'Patrons and sponsors',
    distribution: {
      ...siteConfig.partners.distribution,
      heading: 'Cinema distribution',
      description: 'Rafael Film has expressed preliminary interest in distributing “LAS 44” in Polish cinemas.',
    },
    logos: siteConfig.partners.logos.map((logo, index) => ({
      ...logo,
      alt: [
        'Muzeum Dom Rodziny Pileckich — Pilecki Family Home Museum',
        'Muzeum Żołnierzy Wyklętych i Więźniów Politycznych PRL — Museum of the Cursed Soldiers and Political Prisoners',
        'Muzeum Żołnierzy Wyklętych — Museum of the Cursed Soldiers',
        'Muzeum Armii Krajowej — Home Army Museum in Kraków',
        'Grupa Rekonstrukcji Historycznej Zryw — Zryw Historical Reenactment Group',
      ][index],
    })),
  },
  faq: [
    {
      status: 'pending-content',
      title: 'Why are you making this film?',
      answer: [
        'LAS 44 grew out of conversations with my grandfather Jerzy Godwod, known as “Słoma”, and his written recollections, but tells an original story rather than literally recreating his writings. The Battle of Pecynka was one of the bloodiest partisan battles in the region, yet its story remains largely unknown. We want to preserve the memory of the young people who fought and gave their lives for a free Poland.',
        'We believe films like this are especially needed today. They remind us of courage, sacrifice, responsibility and values that should be passed on to future generations. People who show extraordinary courage even today demonstrate how important those values remain.',
        'We want to make Poland’s first feature-length war film told in one continuous shot, without a single cut. It is an ambitious artistic and technical undertaking, but above all a story that deserves to be told.',
      ].join('\n\n'),
    },
    {
      status: 'pending-content',
      title: 'What will the money pay for?',
      fundingPlan: {
        heading: 'Our goal is PLN 400,000. We are raising it in stages!',
        introduction: [
          'PLN 400,000 may seem like a small budget for a feature-length war film, but our approach can significantly reduce production costs. We plan to tell the story in one continuous shot, which, with careful preparation, will shorten the filming period. Most of the action takes place in a forest, without expensive sets, and follows two central characters. Artificial intelligence (AI) and digital effects will also help us reduce spending on prop weapons, explosions and pyrotechnics.',
          'We have divided the fundraiser into five financing stages. We begin with PLN 20,000; each subsequent threshold will secure funding for specific parts of the production.',
        ],
        stages: [
          { threshold: 'STAGE I – PLN 20,000', name: 'Development', description: 'Refining the screenplay and script doctoring, historical consultations, location research, and essential producing and organisational work.' },
          { threshold: 'STAGE II – PLN 50,000', name: 'Preproduction', description: 'Casting and rehearsals, purchasing or renting period uniforms, prop weapons and other props, preparing costumes and makeup, and essential work at filming locations.' },
          { threshold: 'STAGE III – PLN 150,000', name: 'Film equipment and battle scenes', description: 'Renting camera, lighting and sound equipment; creating practical effects and pyrotechnics; preparing stunt scenes; and paying stunt performers and the specialists responsible for safety during battle sequences.' },
          { threshold: 'STAGE IV – PLN 250,000', name: 'Film crew and technical support', description: 'Paying the camera, lighting and sound crews, on-set technical support and other specialists needed to run the shoot smoothly.' },
          { threshold: 'STAGE V – PLN 400,000', name: 'Cast and filming', description: 'Paying actors; involving reenactors and extras; accommodation, meals and transport for the crew; and the remaining logistics needed to complete the filming period.' },
        ],
        conclusion: [
          'These are cumulative fundraising thresholds, not additional amounts. The full PLN 400,000 covers preparation and filming. Postproduction will be funded separately.',
          'Every contribution brings us closer to making the film and saving this story from being forgotten.',
        ],
      },
    },
    { status: 'pending-content', title: 'When will the film be ready?', answer: 'The premiere date depends on raising the funds and on the production schedule. We will announce it once we can confirm a realistic date.' },
    { status: 'pending-content', title: 'Where will I be able to watch it?', answer: 'We want “LAS 44” to reach cinemas, and we have taken the first step in that direction.', answerEmphasis: 'Rafael Film has expressed preliminary interest in distributing the film in Polish cinemas.' },
    { status: 'pending-content', title: 'Can a company support the film?', answer: 'Yes. We welcome companies interested in supporting or sponsoring the project. Please write to franek@spacefilms.pl.' },
    { status: 'pending-content', title: 'Can I support the film by bank transfer?', bankTransfer: true },
    { status: 'pending-content', title: 'What if the fundraiser exceeds its goal?', answer: 'The current goal is the minimum needed to prepare and begin filming. If we reach it, we will raise the target. A larger budget will help us refine the film and improve the production.' },
  ],
}
