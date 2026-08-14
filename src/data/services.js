// All services live here. Add a new object and it automatically appears in
// the header dropdown, the services grid, the footer, the booking form and
// gets its own detail page at /services/<slug>.
//
// This list mirrors the service categories on the live booking form.

const services = [
  {
    slug: 'emergency',
    title: 'Emergency',
    icon: 'fa-solid fa-truck-fast',
    short: 'Burst pipe, no heat or a gas smell — an engineer on the way within the hour.',
    image: '/images/service-1.png',
    priceFrom: '£130 inc VAT',
    duration: 'Within 1 hour, 24/7',
    tagline: 'Day or night, 365 days a year',
    intro:
      'When heating fails or you smell gas, waiting is not an option. Our emergency team is on call around the clock and carries the parts needed to make most faults safe on the first visit.',
    body: [
      'Every emergency call is answered by a Gas Safe registered engineer, not a call centre. We will talk you through making the property safe while we are on the way — isolating the supply, opening windows, or shutting off a stop tap.',
      'On arrival the engineer diagnoses the fault, explains what has gone wrong in plain English, and gives you a fixed price before any repair work begins. If a part has to be ordered we will make the system safe and leave you with temporary heating where possible.',
    ],
    includes: [
      'Arrival within one hour across our core coverage area',
      'Gas leak detection and making the supply safe',
      'Burst pipe isolation and emergency repair',
      'No heating / no hot water fault finding',
      'Fixed price quoted before work starts',
      'Fully stocked van — most repairs completed same visit',
    ],
    faqs: [
      {
        q: 'What should I do if I can smell gas?',
        a: 'Turn the supply off at the meter, open doors and windows, avoid switches and naked flames, and leave the property. Call the National Gas Emergency line on 0800 111 999, then call us to book the repair.',
      },
      {
        q: 'Do you charge more at night or on weekends?',
        a: 'The emergency callout rate is the same day or night. You are told the price before we set off — there are no surprise out-of-hours surcharges.',
      },
    ],
  },
  {
    slug: 'boiler-repair',
    title: 'Boiler Repair',
    icon: 'fa-solid fa-screwdriver-wrench',
    short: 'Fast, accurate diagnosis and repair for any make or model of boiler.',
    image: '/images/service-2.png',
    priceFrom: 'From £95 inc VAT',
    duration: 'Most repairs same visit',
    tagline: "Diagnosed properly, fixed once",
    intro:
      'Error codes, banging pipes, a pilot light that will not stay lit — our engineers carry diagnostic kit for every major brand so the real fault gets found on the first visit, not guessed at.',
    body: [
      'We start by reading the fault history and running the boiler through its cycle, checking pressure, flow and combustion before touching anything. That means you get an honest answer on what is actually wrong, not just a part swapped and hoped for.',
      'Most faults — pumps, valves, PCBs, sensors, diverter valves — are carried on the van and fixed the same visit. If a specialist part has to be ordered, we will make the boiler safe to run in the meantime wherever possible.',
    ],
    includes: [
      'Full fault diagnosis using manufacturer test procedures',
      'Fixed price quoted before any repair work starts',
      'Common parts carried on the van for same-visit fixes',
      'All major boiler brands covered',
      'Safety and combustion check included with every repair',
      'Advice on repair vs. replace if the boiler is ageing',
    ],
    faqs: [
      {
        q: 'How much does a boiler repair cost?',
        a: 'It depends on the fault, but you are always given a fixed price after diagnosis and before any repair work begins — no surprises on the invoice.',
      },
      {
        q: 'What if my boiler cannot be repaired?',
        a: 'We will tell you plainly, explain why, and give you a no-obligation quote for a replacement so you can decide what makes sense.',
      },
    ],
  },
  {
    slug: 'boiler-service',
    title: 'Boiler Service',
    icon: 'fa-solid fa-gauge-high',
    short: 'Keep your boiler running safely and efficiently with annual servicing.',
    image: '/images/service-3.png',
    priceFrom: '£95 inc VAT',
    duration: 'About 45–60 minutes',
    tagline: 'The cheapest repair is the one you avoid',
    intro:
      'An annual service keeps your manufacturer warranty valid, keeps the unit burning efficiently, and catches the small faults that turn into December breakdowns.',
    body: [
      'Our engineer strips and cleans the burner, heat exchanger and condensate trap, checks the gas pressure and flue gas readings against the manufacturer specification, and tests every safety device on the appliance.',
      'You receive a written service record with the readings taken, any advisories noted, and a clear yes or no on whether the appliance is safe to use. If we spot something wearing out, you will hear about it before it fails, not after.',
    ],
    includes: [
      'Full flue gas analysis and combustion readings',
      'Burner, heat exchanger and condensate trap cleaned',
      'Gas rate and operating pressure checked',
      'All safety devices tested',
      'System pressure and expansion vessel check',
      'Written service record for your warranty',
    ],
    faqs: [
      {
        q: 'How often should a boiler be serviced?',
        a: 'Once every 12 months. Nearly every manufacturer warranty requires it, and missing a service can invalidate cover.',
      },
      {
        q: 'Do you service oil and LPG appliances?',
        a: 'Yes — natural gas, LPG and oil are all covered by our engineers.',
      },
    ],
  },
  {
    slug: 'gas-repair-installation',
    title: 'Gas Repair/Installation',
    icon: 'fa-solid fa-fire-flame-simple',
    short: 'Gas pipework, supply and appliance repairs and installations, done safely.',
    image: '/images/service-4.png',
    priceFrom: 'From £110 inc VAT',
    duration: 'Same day in most cases',
    tagline: 'Gas work belongs to a registered engineer',
    intro:
      'From a new gas run for an appliance to tracing a drop in pressure across the system, gas pipework and installation work is only ever carried out by our Gas Safe registered engineers.',
    body: [
      'We install and extend gas pipework for cookers, fires, hobs and outdoor appliances, and diagnose pressure or supply faults across existing installations. Every job includes a full tightness test before it is signed off.',
      'If you are renovating or adding a new gas appliance, we can route and install the supply pipework at the same time as first-fix plumbing and electrics, keeping the job tidy and avoiding repeat visits.',
    ],
    includes: [
      'New gas pipework installed and pressure tested',
      'Gas supply fault finding and repair',
      'Appliance connection points added or relocated',
      'Full tightness testing on every job',
      'Meter and regulator checks',
      'Gas Safe certification on completion',
    ],
    faqs: [
      {
        q: 'Can you install a gas supply to an outbuilding or garage?',
        a: 'Yes, subject to a site survey to confirm the run and ventilation requirements — we will quote this as part of the visit.',
      },
      {
        q: 'Is a gas tightness test required after any work?',
        a: 'Yes. Any time a gas installation is altered we carry out a tightness test before certifying it as safe to use.',
      },
    ],
  },
  {
    slug: 'plumbing-services',
    title: 'Plumbing Services',
    icon: 'fa-solid fa-faucet-drip',
    short: "From leaks to full installations, we've got you covered.",
    image: '/images/service-5.jpg',
    priceFrom: 'From £95 inc VAT',
    duration: 'Same or next day',
    tagline: 'General plumbing, done properly',
    intro:
      'Everyday plumbing handled by engineers who also work on gas — which means the person fixing your tap understands the system behind it.',
    body: [
      'We cover leak detection and repair, tap and shower replacement, toilet and cistern faults, outside taps, stop tap replacement, blockages and full bathroom pipework installation.',
      'Small jobs get a fixed price up front so you know what you are paying before we start. Larger work is quoted in writing with a clear breakdown of parts and labour.',
    ],
    includes: [
      'Leak detection and pipe repair',
      'Taps, showers, toilets and cisterns',
      'Stop taps, isolation valves and outside taps',
      'Blocked sinks, baths and waste pipes',
      'Bathroom and kitchen pipework installation',
      'Water pressure and pump problems',
    ],
    faqs: [
      {
        q: 'Do you charge a callout fee on top of the labour?',
        a: 'No. The price you are quoted covers the visit and the work described — no separate callout charge stacked on top.',
      },
      {
        q: 'Can you find a leak without pulling up the floor?',
        a: 'In most cases yes. We use thermal and acoustic detection to locate leaks before any floor comes up.',
      },
    ],
  },
  {
    slug: 'cooker-installation',
    title: 'Cooker Installation',
    icon: 'fa-solid fa-kitchen-set',
    short: 'Safe installation of gas cookers and hobs by qualified engineers.',
    image: '/images/service-6.jpg',
    priceFrom: 'From £85 inc VAT',
    duration: 'Around 1–2 hours',
    tagline: 'Connected, tested and certified',
    intro:
      'Connecting a gas cooker is legally work for a Gas Safe registered engineer. We install freestanding cookers, range cookers and built-in hobs, and certify the job on completion.',
    body: [
      'The installation includes disconnecting and removing your old appliance, fitting a new bayonet fitting or rigid connection where required, and checking the stability bracket and chain on freestanding cookers.',
      'Before we leave, we carry out a tightness test on the gas installation, check ventilation meets the appliance requirement, and run every burner to confirm correct combustion. You receive a certificate for your records.',
    ],
    includes: [
      'Old appliance disconnected and removed',
      'New bayonet or rigid gas connection fitted',
      'Stability bracket and anti-tip chain fitted',
      'Full gas tightness test on the installation',
      'Ventilation and clearance check',
      'Installation certificate issued',
    ],
    faqs: [
      {
        q: 'Can I connect a gas cooker myself?',
        a: 'No. Connecting any gas appliance must be done by a Gas Safe registered engineer — doing it yourself is illegal and will invalidate your home insurance.',
      },
      {
        q: 'Do you install range cookers?',
        a: 'Yes, including dual fuel ranges. Let us know the make and model when booking so we bring the right connection.',
      },
    ],
  },
  {
    slug: 'appliance-installation',
    title: 'Appliance Installation',
    icon: 'fa-solid fa-plug-circle-bolt',
    short: 'Safe installation of gas fires, water heaters and other gas appliances.',
    image: '/images/service-7.png',
    priceFrom: 'From £120 inc VAT',
    duration: 'Half day typically',
    tagline: 'Any gas appliance, fitted and certified',
    intro:
      'Gas fires, water heaters, tumble dryers and other gas appliances all need a sound flue or ventilation route and a proper commissioning check. We install, connect and certify the lot.',
    body: [
      'Before installation we inspect the flue or ventilation route and confirm the appliance suits the room it is going into. The unit is then fitted to the manufacturer instructions with the correct connections and clearances.',
      'Commissioning includes a gas rate check and, where relevant, a smoke and spillage test to confirm combustion products are leaving the property properly. You get a full demonstration of the controls before we hand over.',
    ],
    includes: [
      'Flue and ventilation inspection and testing',
      'Gas fires, water heaters and other gas appliances',
      'Correct connections, clearances and closure plates',
      'Gas rate and pressure commissioning',
      'Smoke and spillage safety testing where applicable',
      'Installation certificate issued',
    ],
    faqs: [
      {
        q: 'Can you fit an appliance where there is no chimney?',
        a: 'In many cases yes — a balanced flue or flueless appliance can be installed on a suitable external wall, subject to a site check.',
      },
      {
        q: 'Do you remove the old appliance?',
        a: 'Yes, disconnection and removal of the old unit is included as part of the installation.',
      },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
export const serviceTitles = services.map((s) => s.title);

export default services;
