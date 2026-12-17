import type { ImageName } from './images';

export type Lang = 'en' | 'ml';

export const BUSINESS = {
  name: 'Steel Garners',
  owner: 'Mujeeb Rahman',
  phoneRaw: '919847133527',
  phoneDisplay: '+91 98471 33527',
  phoneShort: '98471 33527',
  telHref: 'tel:+919847133527',
  locality: 'Athinhal, Kanhangad',
  addressFullEn: 'Steel Garners, Kasaragod – Kannur Road, Athinhal, Kanhangad, Kerala 671316',
  addressFullMl: 'സ്റ്റീൽ ഗാർണേഴ്സ്, കാസർഗോഡ് – കണ്ണൂർ റോഡ്, അതിഞ്ഞാൽ, കാഞ്ഞങ്ങാട്, കേരളം 671316',
  mapsUrl: 'https://share.google/zUpUt5het7r5GYymv',
  mapsEmbedUrl: 'https://www.google.com/maps?cid=7892148060313300742&output=embed&z=15',
  serviceAreasEn: ['All around Kerala and South India'],
  serviceAreasMl: ['കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും'],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export type ShutterCategory = 'all' | 'shop' | 'heavy' | 'materials';

export const THICKNESS_OPTIONS = ['18G', '19G', '20G', '21G', '22G'] as const;

export interface ShutterItem {
  id: string;
  category: Exclude<ShutterCategory, 'all'>;
  image: ImageName;
  imageAltEn: string;
  imageAltMl: string;
  tagEn: string;
  tagMl: string;
  titleEn: string;
  titleMl: string;
  descEn: string;
  descMl: string;
  specs: Array<{
    labelEn: string;
    labelMl: string;
    valueEn: string;
    valueMl: string;
  }>;
  whatsappMsgEn: string;
}

export const SHUTTER_ITEMS: ShutterItem[] = [
  {
    id: 'gi-rolling',
    category: 'shop',
    image: 'hero-shutter',
    imageAltEn: 'Galvanized iron rolling shutters installed on a commercial shopfront in Kanhangad',
    imageAltMl: 'കടമുറികളിൽ ഘടിപ്പിച്ച ഗാൽവനൈസ്ഡ് അയൺ റോളിംഗ് ഷട്ടറുകൾ',
    tagEn: 'MOST POPULAR FOR SHOPS',
    tagMl: 'കടകൾക്ക് ഏറ്റവും അനുയോജ്യം',
    titleEn: 'Galvanized Iron (GI) Rolling Shutters',
    titleMl: 'ഗാൽവനൈസ്ഡ് അയൺ (GI) റോളിംഗ് ഷട്ടർ',
    descEn:
      'Strong, rust-resistant rolling shutters built for daily opening and closing. Ideal for Kerala monsoon rain and coastal humidity.',
    descMl:
      'കേരളത്തിലെ മഴയ്ക്കും തീരദേശ കാറ്റിനും തുരുമ്പെടുക്കാതെ ദീർഘകാലം നിലനിൽക്കുന്ന ശക്തമായ റോളിംഗ് ഷട്ടറുകൾ. ദിവസേനയുള്ള ഉപയോഗത്തിന് എളുപ്പത്തിൽ തുറക്കാനും അടക്കാനും സാധിക്കും.',
    specs: [
      {
        labelEn: 'Sheet Thickness',
        labelMl: 'ഷീറ്റ് കനം (ഗേജ്)',
        valueEn: '18G, 19G, 20G, 21G & 22G Rust-Resistant GI',
        valueMl: '18G, 19G, 20G, 21G, 22G തുരുമ്പ് പിടിക്കാത്ത GI ഷീറ്റ്',
      },
      {
        labelEn: 'Operation',
        labelMl: 'പ്രവർത്തനം',
        valueEn: 'Manual Push-Pull or Gear Handle',
        valueMl: 'കൈകൊണ്ട് ഉയർത്തുന്നതും ഗിയർ സംവിധാനവും',
      },
      {
        labelEn: 'Best Suited For',
        labelMl: 'ഉപയോഗിക്കുന്നത്',
        valueEn: 'Retail shops, medicals, textiles & offices',
        valueMl: 'കടകൾ, മെഡിക്കൽ സ്റ്റോറുകൾ, ടെക്സ്റ്റൈൽസ്, ഓഫീസുകൾ',
      },
    ],
    whatsappMsgEn:
      'Hello Steel Garners, I would like to know the rate for a GI Rolling Shutter.',
  },
  {
    id: 'motorized',
    category: 'heavy',
    image: 'motorized-shutter',
    imageAltEn: 'Dark powder-coated motorized rolling shutter half open with wall switch box',
    imageAltMl: 'മോട്ടോർ ഘടിപ്പിച്ച ഹെവി-ഡ്യൂട്ടി റോളിംഗ് ഷട്ടർ',
    tagEn: 'WIDE OPENINGS & SHOWROOMS',
    tagMl: 'ഷോറൂമുകൾക്കും വലിയ വാതിലുകൾക്കും',
    titleEn: 'Motorized Heavy-Duty Shutters',
    titleMl: 'മോട്ടോറൈസ്ഡ് റോളിംഗ് ഷട്ടർ',
    descEn:
      'Open and close tall or wide heavy shutters easily with a wall key-switch or remote control. Includes manual chain pulley for power cuts.',
    descMl:
      'വലിയ ഷോറൂമുകളിലും ഗോഡൗണുകളിലും സ്വിച്ചോ റിമോട്ടോ ഉപയോഗിച്ച് ആയാസമില്ലാതെ പ്രവർത്തിപ്പിക്കാം. കറന്റ് ഇല്ലാത്തപ്പോൾ കൈകൊണ്ട് തുറക്കാനുള്ള ചെയിൻ സൗകര്യവുമുണ്ട്.',
    specs: [
      {
        labelEn: 'Motor Capacity',
        labelMl: 'മോട്ടോർ ശേഷി',
        valueEn: '300 kg to 1000 kg Heavy-Duty AC Motor',
        valueMl: '300 kg മുതൽ 1000 kg വരെ ഹെവി മോട്ടോർ',
      },
      {
        labelEn: 'Power-Cut Backup',
        labelMl: 'കറന്റ് പോയാൽ',
        valueEn: 'Built-in manual chain pulley override',
        valueMl: 'മാനുവൽ ചെയിൻ പുള്ളി വഴി എളുപ്പം തുറക്കാം',
      },
      {
        labelEn: 'Best Suited For',
        labelMl: 'ഉപയോഗിക്കുന്നത്',
        valueEn: 'Showrooms, supermarkets, godowns & garages',
        valueMl: 'ഷോറൂമുകൾ, സൂപ്പർമാർക്കറ്റുകൾ, ഗോഡൗണുകൾ, കാർ ഗാരേജുകൾ',
      },
    ],
    whatsappMsgEn:
      'Hello Steel Garners, I am interested in a Motorized Rolling Shutter. Please share details.',
  },
  {
    id: 'grill-perforated',
    category: 'shop',
    image: 'perforated-grill-shutter',
    imageAltEn: 'See-through steel rolling grill shutter fitted on a clean retail storefront',
    imageAltMl: 'ഉള്ളിലേക്ക് കാണാവുന്ന റോളിംഗ് ഗ്രിൽ ഷട്ടർ',
    tagEn: 'SECURITY WITH VISIBILITY',
    tagMl: 'സുരക്ഷയും കാഴ്ചയും ഒരുമിച്ച്',
    titleEn: 'Rolling Grills & Perforated Shutters',
    titleMl: 'റോളിംഗ് ഗ്രിൽ & പെർഫൊറേറ്റഡ് ഷട്ടർ',
    descEn:
      'Strong mild-steel grill or fine perforated slats that keep your shop fully locked while allowing airflow and inside display visibility.',
    descMl:
      'കട പൂട്ടിയ ശേഷവും ഉള്ളിലെ സാധനങ്ങൾ കാണാനും വായുസഞ്ചാരം ലഭിക്കാനും സഹായിക്കുന്ന ഉറപ്പുള്ള എം.എസ് ഗ്രിൽ, പെർഫൊറേറ്റഡ് ഷട്ടറുകൾ.',
    specs: [
      {
        labelEn: 'Material',
        labelMl: 'മെറ്റീരിയൽ',
        valueEn: 'Heavy MS (Mild Steel) rod grill / Perforated GI',
        valueMl: 'കട്ടിയുള്ള MS റോഡ് ഗ്രിൽ / പെർഫൊറേറ്റഡ് GI',
      },
      {
        labelEn: 'Locking',
        labelMl: 'ലോക്ക് സംവിധാനം',
        valueEn: 'Dual central bottom lock & padlock clamps',
        valueMl: 'ശക്തമായ സെന്റർ ലോക്കും പാഡ്‌ലോക്ക് ക്ലാമ്പുകളും',
      },
      {
        labelEn: 'Best Suited For',
        labelMl: 'ഉപയോഗിക്കുന്നത്',
        valueEn: 'Jewelleries, banks, bakeries, malls & corridors',
        valueMl: 'ജ്വല്ലറികൾ, ബാങ്കുകൾ, ബേക്കറികൾ, വരാന്തകൾ',
      },
    ],
    whatsappMsgEn:
      'Hello Steel Garners, I would like details and rate for a Rolling Grill / Perforated Shutter.',
  },
  {
    id: 'shutter-materials',
    category: 'materials',
    image: 'shutter-spares',
    imageAltEn: 'All rolling shutter materials and spare parts including coiled springs, locks, bearings, brackets and slats',
    imageAltMl: 'റോളിംഗ് ഷട്ടറിന്റെ എല്ലാ മെറ്റീരിയലുകളും സ്പെയർ പാർട്സുകളും: സ്പ്രിംഗുകൾ, ലോക്കുകൾ, ബെയറിംഗുകൾ, ബ്രാക്കറ്റുകൾ, പട്ടികൾ',
    tagEn: 'ALL SHUTTER MATERIALS & SPARES',
    tagMl: 'എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും സ്പെയറുകളും',
    titleEn: 'All Shutter Materials & Spare Parts',
    titleMl: 'എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും സ്പെയർ പാർട്സുകളും',
    descEn:
      'Slats, guide channels, springs, locks, bearings, brackets, pipes, hood covers, gear boxes and motors. Available wholesale and retail in every thickness: 18G, 19G, 20G, 21G and 22G.',
    descMl:
      'സ്ലാറ്റുകൾ, ഗൈഡ് ചാനലുകൾ, സ്പ്രിംഗുകൾ, ലോക്കുകൾ, ബെയറിംഗുകൾ, ബ്രാക്കറ്റുകൾ, പൈപ്പുകൾ, ഹുഡ് കവറുകൾ, ഗിയർ ബോക്സുകൾ, മോട്ടോറുകൾ. എല്ലാ കനത്തിലും 18G, 19G, 20G, 21G, 22G മൊത്തവും ചില്ലറയും ലഭ്യം.',
    specs: [
      {
        labelEn: 'Sheet Thickness',
        labelMl: 'ഷീറ്റ് കനം (ഗേജ്)',
        valueEn: '18G, 19G, 20G, 21G & 22G',
        valueMl: '18G, 19G, 20G, 21G, 22G',
      },
      {
        labelEn: 'Full Range',
        labelMl: 'ലഭ്യമായ എല്ലാം',
        valueEn: 'Slats, channels, springs, locks, bearings, brackets, pipes, hood covers, gears & motors',
        valueMl: 'പട്ടികൾ, ചാനലുകൾ, സ്പ്രിംഗുകൾ, ലോക്കുകൾ, ബെയറിംഗുകൾ, ബ്രാക്കറ്റുകൾ, പൈപ്പുകൾ, ഹുഡ് കവറുകൾ, ഗിയറുകൾ, മോട്ടോറുകൾ',
      },
      {
        labelEn: 'Buy As',
        labelMl: 'വാങ്ങാനുള്ള രീതി',
        valueEn: 'Single spare part or complete shutter set',
        valueMl: 'ഒരു സ്പെയർ പാർട്ട് മാത്രമോ മുഴുവൻ ഷട്ടർ സെറ്റോ',
      },
    ],
    whatsappMsgEn:
      'Hello Steel Garners, I would like details and rates for all shutter materials and spare parts.',
  },
];

export interface MaterialItem {
  nameEn: string;
  nameMl: string;
  specEn: string;
  specMl: string;
  useEn: string;
  useMl: string;
}

export const MATERIAL_ITEMS: MaterialItem[] = [
  {
    nameEn: 'GI & MS Shutter Patti (Slats)',
    nameMl: 'GI & MS ഷട്ടർ പട്ടി (സ്ലാറ്റുകൾ)',
    specEn: '18G, 19G, 20G, 21G & 22G · 3-inch / 4-inch',
    specMl: '18G, 19G, 20G, 21G, 22G · 3 ഇഞ്ച് / 4 ഇഞ്ച്',
    useEn: 'Cut-to-length corrugated and flat rolling slats',
    useMl: 'ആവശ്യമായ നീളത്തിൽ മുറിച്ച് നൽകുന്ന ഷട്ടർ പട്ടികൾ',
  },
  {
    nameEn: 'Side Guide Channels',
    nameMl: 'സൈഡ് ഗൈഡ് ചാനലുകൾ',
    specEn: 'Heavy MS / GI Deep U-Channel',
    specMl: 'കട്ടിയുള്ള MS / GI ഡീപ് U-ചാനൽ',
    useEn: 'Smooth vertical track with wind-lock option',
    useMl: 'കാറ്റിൽ ഇളകാതെ ഷട്ടർ സുഗമമായി നീങ്ങാനുള്ള ട്രാക്ക്',
  },
  {
    nameEn: 'High-Tensile Tension Springs',
    nameMl: 'ഹൈ-ടെൻസൈൽ ടെൻഷൻ സ്പ്രിംഗുകൾ',
    specEn: 'Oil-tempered helical steel coils',
    specMl: 'ഉറപ്പുള്ള ഓയിൽ-ടെമ്പേർഡ് സ്റ്റീൽ സ്പ്രിംഗുകൾ',
    useEn: 'Light, balanced lifting for small & wide shutters',
    useMl: 'ഭാരം കുറച്ച് ഷട്ടർ എളുപ്പത്തിൽ ഉയർത്താൻ സഹായിക്കുന്നു',
  },
  {
    nameEn: 'Bottom Plate & Angle Lock Bar',
    nameMl: 'ബോട്ടം പ്ലേറ്റും ആംഗിൾ ലോക്ക് ബാറും',
    specEn: 'Double-angle heavy MS / GI bottom rail',
    specMl: 'ഡബിൾ-ആംഗിൾ കട്ടിയുള്ള അടിഭാഗ പ്ലേറ്റ്',
    useEn: 'Extra ground rigidity and lock housing support',
    useMl: 'അടിഭാഗത്തിന് കൂടുതൽ ഉറപ്പും ലോക്ക് സുരക്ഷയും',
  },
  {
    nameEn: 'Spring Box, Brackets & Shaft Pipe',
    nameMl: 'സ്പ്രിംഗ് ബോക്സ്, ബ്രാക്കറ്റ് & പൈപ്പ്',
    specEn: 'Cast-iron pulley box & heavy MS axle pipe',
    specMl: 'കാസ്റ്റ്-അയൺ പുള്ളി ബോക്സും MS ആക്സിൽ പൈപ്പും',
    useEn: 'Complete overhead drum assembly components',
    useMl: 'ഷട്ടറിന്റെ മുകളിലെ റോളർ സംവിധാനത്തിന്റെ മുഴുവൻ ഭാഗങ്ങളും',
  },
  {
    nameEn: 'Center Locks, Side Locks & Bearings',
    nameMl: 'സെന്റർ ലോക്ക്, സൈഡ് ലോക്ക് & ബെയറിംഗ്',
    specEn: 'Dual-key central locks · Heavy ball bearings',
    specMl: 'ഡ്യുവൽ-കീ സെന്റർ ലോക്കുകൾ · ബോൾ ബെയറിംഗുകൾ',
    useEn: 'Anti-theft shutter locks, hasps & smooth rollers',
    useMl: 'ശക്തമായ സുരക്ഷാ പൂട്ടുകളും ശബ്ദരഹിത ബെയറിംഗുകളും',
  },
  {
    nameEn: 'Protective Top Hood Cover',
    nameMl: 'മുകളിലെ ഹുഡ് കവർ ബോക്സ്',
    specEn: 'GI sheet weatherproof outer box',
    specMl: 'മഴയും പൊടിയും തടയുന്ന GI ഷീറ്റ് കവർ',
    useEn: 'Shields springs and motor from heavy monsoon rain',
    useMl: 'കനത്ത മഴയിൽ നിന്ന് സ്പ്രിംഗിനെയും മോട്ടോറിനെയും സംരക്ഷിക്കുന്നു',
  },
  {
    nameEn: 'Mechanical Gear Box & Electric Motors',
    nameMl: 'ഗിയർ ബോക്സും ഇലക്ട്രിക് മോട്ടോറുകളും',
    specEn: 'Hand-crank gears · 300–1000 kg AC motors',
    specMl: 'ഹാൻഡ് ഗിയറുകൾ · 300–1000 kg മോട്ടോറുകൾ',
    useEn: 'With limit switches, push-button box & remotes',
    useMl: 'സ്വിച്ച് ബോക്സും റിമോട്ടും സഹിതം ലഭ്യം',
  },
];

export interface FaqItem {
  qEn: string;
  qMl: string;
  aEn: string;
  aMl: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    qEn: 'Which areas do you deliver to?',
    qMl: 'ഏതൊക്കെ സ്ഥലങ്ങളിലേക്കാണ് ഡെലിവറി ചെയ്യുന്നത്?',
    aEn: 'Our shop is in Athinhal, Kanhangad. We deliver rolling shutters, shutter materials and spare parts across all around Kerala and South India. Call us to confirm delivery to your location.',
    aMl: 'ഞങ്ങളുടെ കട കാഞ്ഞങ്ങാട് അതിഞ്ഞാലിലാണ്. കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും റോളിംഗ് ഷട്ടറുകളും ഷട്ടർ മെറ്റീരിയലുകളും സ്പെയർ പാർട്സുകളും ഡെലിവറി ചെയ്യുന്നു. നിങ്ങളുടെ സ്ഥലത്തേക്ക് ഡെലിവറി ഉറപ്പാക്കാൻ വിളിക്കാം.',
  },
  {
    qEn: 'Which sheet gauge is best for heavy rain and coastal weather?',
    qMl: 'കനത്ത മഴയ്ക്കും തീരദേശ കാലാവസ്ഥയ്ക്കും ഏത് ഷീറ്റ് ഗേജാണ് നല്ലത്?',
    aEn: 'For a standard single shop (around 7 to 10 ft wide), 20-gauge galvanized iron (GI) offers strong life and smooth daily lifting. For wider shopfronts, main-road showrooms or godowns, we recommend thicker 18-gauge GI with a weatherproof hood box. We supply every thickness: 18G, 19G, 20G, 21G and 22G.',
    aMl: 'സാധാരണ കടമുറികൾക്ക് (7 മുതൽ 10 അടി വരെ വീതി) 20 ഗേജ് ഗാൽവനൈസ്ഡ് അയൺ (GI) ഷീറ്റാണ് മികച്ചതും ഉയർത്താൻ എളുപ്പമുള്ളതും. വീതി കൂടിയ ഷോറൂമുകൾക്കും ഗോഡൗണുകൾക്കും കൂടുതൽ ഉറപ്പിനായി 18 ഗേജ് GI ഷീറ്റും മുകളിൽ ഹുഡ് കവറും നിർദ്ദേശിക്കുന്നു. 18G, 19G, 20G, 21G, 22G എന്നിങ്ങനെ എല്ലാ കനവും ഞങ്ങൾ നൽകുന്നു.',
  },
  {
    qEn: 'Can I buy only shutter materials or spare parts without fitting?',
    qMl: 'ഫിറ്റിംഗ് ഇല്ലാതെ ഷട്ടർ മെറ്റീരിയലുകളോ സ്പെയർ പാർട്സോ മാത്രമായി വാങ്ങാനാകുമോ?',
    aEn: 'Yes. Contractors, welders, building owners and local workshops can purchase individual GI/MS patti slats, guide channels, springs, locks, brackets, pipes and motors directly from our Athinhal shop in wholesale or retail quantities.',
    aMl: 'തീർച്ചയായും. കോൺട്രാക്ടർമാർക്കും വെൽഡർമാർക്കും വീട്ടുടമകൾക്കും കടയുടമകൾക്കും ഷട്ടർ പട്ടികൾ, ചാനലുകൾ, സ്പ്രിംഗുകൾ, ലോക്കുകൾ, ബ്രാക്കറ്റുകൾ, പൈപ്പുകൾ, മോട്ടോറുകൾ എന്നിവ മൊത്തമായും ചില്ലറയായും അതിഞ്ഞാലിലെ കടയിൽ നിന്ന് നേരിട്ട് വാങ്ങാം.',
  },
  {
    qEn: 'Do you supply every shutter sheet thickness?',
    qMl: 'എല്ലാ ഷട്ടർ ഷീറ്റ് കനങ്ങളും ലഭ്യമാണോ?',
    aEn: 'Yes. We supply every thickness: 18G, 19G, 20G, 21G and 22G. Tell us your opening size and how often the shutter is used, and we will help you choose the right gauge for strength and daily handling.',
    aMl: 'അതെ. 18G, 19G, 20G, 21G, 22G എന്നിങ്ങനെ എല്ലാ കനവും ലഭ്യമാണ്. നിങ്ങളുടെ ഓപ്പണിംഗിന്റെ അളവും ഷട്ടർ ഉപയോഗിക്കുന്ന രീതിയും അറിയിച്ചാൽ ശക്തിക്കും ദിവസേനയുള്ള ഉപയോഗത്തിനും അനുയോജ്യമായ ഗേജ് തിരഞ്ഞെടുക്കാൻ സഹായിക്കും.',
  },
  {
    qEn: 'What happens to a motorized shutter if there is a power cut?',
    qMl: 'കറന്റ് ഇല്ലാത്ത സമയത്ത് മോട്ടോറൈസ്ഡ് ഷട്ടർ എങ്ങനെ തുറക്കും?',
    aEn: 'Every motorized rolling shutter we fit includes a manual chain pulley system. Even during long power cuts, one person can safely pull the chain to open or lock the shutter without forcing the motor.',
    aMl: 'ഞങ്ങൾ ഘടിപ്പിക്കുന്ന എല്ലാ മോട്ടോറൈസ്ഡ് ഷട്ടറുകളിലും മാനുവൽ ചെയിൻ പുള്ളി സംവിധാനം ഉണ്ടാകും. കറന്റ് പോയാലും ഒരാൾക്ക് എളുപ്പത്തിൽ ചെയിൻ വലിച്ച് ഷട്ടർ തുറക്കാനും അടക്കാനും സാധിക്കും.',
  },
];

export const COPY = {
  en: {
    topHours: 'Mon – Sat: 9:00 AM – 6:00 PM',
    topSubHours: 'Sunday: Closed',
    tagline: 'Strength you can trust. Security you can count on.',
    langSwitch: 'മലയാളം',
    langAria: 'Switch website language to Malayalam',
    brandSub: 'Athinhal, Kanhangad',
    navShutters: 'Shutters',
    navMaterials: 'Materials',
    navEstimator: 'Size Calculator',
    navContact: 'Contact',
    menuOpen: 'Menu',
    menuClose: 'Close',
    callLabel: 'Call',

    heroEyebrow: 'ATHINHAL, KANHANGAD · SHUTTER SHOP & FITTING',
    heroTitle: 'Strong Rolling Shutters & Fitting Materials',
    heroSubtitle:
      'Complete supply of rust-resistant GI rolling shutters, all shutter materials and spare parts, plus expert new fitting. Strength and security, delivered across Kerala and South India.',
    heroCallCta: 'Call +91 98471 33527',
    heroWaCta: 'WhatsApp for Quote',
    heroWaMessage:
      'Hello Steel Garners, I visited your website and need details about rolling shutters and materials.',
    heroCaptionTop: 'GALVANIZED IRON ROLLING SHUTTERS',
    heroCaptionSub: 'Rust-Resistant Coastal Grade',
    heroFact1Title: 'All Thicknesses in Stock',
    heroFact1Sub: '18G, 19G, 20G, 21G & 22G',
    heroFact2Title: 'Wholesale & Retail Stock',
    heroFact2Sub: 'Slats, springs, channels & locks',
    heroFact3Title: 'Fast On Delivery',
    heroFact3Sub: 'Across Kerala & South India',

    trust1Title: 'Owner Supervision',
    trust1Sub: 'Deal directly with the owner',
    trust2Title: 'Made for Kerala Rain',
    trust2Sub: 'Rust-resistant coastal-grade GI steel',
    trust3Title: 'Honest Sheet Gauge',
    trust3Sub: 'Check steel thickness before fitting',
    trust4Title: 'Materials + Fitting',
    trust4Sub: 'Everything under one shop in Athinhal',

    shuttersEyebrow: 'WHAT WE SUPPLY & FIT',
    shuttersTitle: 'Shutters, Materials & Fitting',
    shuttersSubtitle:
      'Clear, practical options for shops, godowns, showrooms, and homes. Tap WhatsApp on any shutter to ask today’s rate.',
    filterAll: 'All Products',
    filterShop: 'Shop & Retail',
    filterHeavy: 'Godown & Wide',
    filterMaterials: 'Materials & Spares',
    askRateWa: 'Ask Rate on WhatsApp',
    callShop: 'Call Shop',

    materialsEyebrow: 'MATERIALS & SPARE PARTS SHOP',
    materialsTitle: 'All Shutter Materials in Stock',
    materialsSubtitle:
      'Supplying builders, welding workshops, contractors, and shop owners across Kerala and South India. Buy full shutter sets or single spare parts from our Athinhal shop.',
    tabWarehouse: 'Steel Stock & Channels',
    thicknessLabel: 'Every thickness available:',
    tabSpares: 'Springs, Locks & Spares',
    bulkTitle: 'Need contractor or bulk order pricing?',
    bulkDesc:
      'Send your cutting list on WhatsApp or call directly. We arrange neat bundles ready for pickup or site delivery.',
    bulkCta: 'Send Material List on WhatsApp',
    bulkWaMsg:
      'Hello Steel Garners, I want to check rates and stock for all rolling shutter materials.',
    colItem: 'Material / Spare Part',
    colSpec: 'Available Grade / Size',
    colAction: 'Enquire',
    inquireBtn: 'Ask Rate',

    ownerEyebrow: 'DIRECT & DEPENDABLE',
    ownerTitle: 'Talk Directly to the Owner: No Middlemen',
    ownerQuote:
      '“A shop shutter is something you open every morning and trust every night when you lock up and go home. We make sure you get the exact gauge you pay for, properly balanced springs, and solid locks that last through Kanhangad’s heavy monsoons.”',
    ownerRole: 'Owner, Steel Garners · Athinhal, Kanhangad',
    ownerPoints: [
      'Inspect steel patti thickness & springs before installation',
      'Clear, written total quote covering material and fitting',
      'Proper plumb alignment so the shutter runs light and quiet',
      'Dependable phone support for delivery and fitting guidance',
    ],
    ownerCallCta: 'Speak to the Owner',
    processHeading: 'How Ordering Works: 3 Simple Steps',
    steps: [
      {
        num: '01',
        title: 'Call or WhatsApp Us',
        desc: 'Tell us your opening size, the materials you need, or your delivery location on +91 98471 33527.',
      },
      {
        num: '02',
        title: 'Confirm Your Order & Quote',
        desc: 'We confirm the exact total quote, sheet thickness and delivery schedule before dispatch.',
      },
      {
        num: '03',
        title: 'Fast Delivery & Clean Fitting',
        desc: 'Right-gauge shutters and materials are delivered on time and fitted properly with full lock, grease and balance check.',
      },
    ],

    estEyebrow: 'EASY SIZE CALCULATOR',
    estTitle: 'Check Your Shutter Size & Send on WhatsApp',
    estSubtitle:
      'Enter your rough width and height in feet below. We’ll recommend the right sheet thickness and prepare a ready WhatsApp message for today’s rate.',
    estPresetsLabel: 'Common Shop Sizes (Tap to fill):',
    estWidthLabel: 'Width (in feet)',
    estHeightLabel: 'Height (in feet)',
    estTypeLabel: 'Choose Shutter Type:',
    estQtyLabel: 'Number of Shutters:',
    estSlipHeader: 'YOUR SHUTTER SUMMARY',
    estSlipSub: 'Steel Garners · Athinhal, Kanhangad',
    estRowType: 'Shutter Type',
    estRowSingleSize: 'Size (Width × Height)',
    estRowQty: 'Quantity',
    estRowTotalArea: 'Total Area',
    estRowGauge: 'Recommended Steel',
    estRowLift: 'Suggested Operation',
    estSqFt: 'sq. ft.',
    estFeet: 'ft',
    estRateNote:
      'Steel prices change frequently. Send this summary on WhatsApp for today’s exact rate. Every thickness is available: 18G, 19G, 20G, 21G and 22G. We confirm thickness, delivery time and total cost before dispatch.',
    estSendWa: 'Send Details on WhatsApp',
    estWideTip:
      'Because this opening is wider or taller than average, heavier 18-gauge steel with a gear handle or electric motor is recommended for safe lifting.',

    faqEyebrow: 'COMMON QUESTIONS',
    faqTitle: 'Straight Answers Before You Call',

    contactEyebrow: 'VISIT OR CALL OUR SHOP',
    contactTitle: 'Contact Steel Garners',
    contactSubtitle:
      'Visit our shop in Athinhal, Kanhangad. We deliver shutters and all shutter materials across Kerala and South India; leave your number and we will call you back.',
    ownerDisplay: 'Owner',
    labelOwner: 'Owner / Proprietor',
    labelPhone: 'Phone & WhatsApp',
    copyNumber: 'Copy Number',
    copiedNumber: 'Copied!',
    labelAddress: 'Shop Location',
    labelHours: 'Working Hours',
    hoursDetail: 'Monday – Saturday: 9:00 AM – 6:00 PM',
    hoursSunday: 'Sunday: Closed',
    labelAreas: 'Areas We Serve',
    openMaps: 'Open in Google Maps',

    formTitle: 'Request a Free Call Back',
    formSub: 'Fill in your details below. It takes less than 30 seconds.',
    fieldName: 'Your Name',
    fieldNamePlaceholder: 'e.g. Rajesh Kumar / Abdul Razak',
    fieldPhone: 'Your Mobile Number',
    fieldPhonePlaceholder: 'e.g. 98471 XXXXX',
    fieldPlace: 'Your Town / Area',
    fieldPlacePlaceholder: 'e.g. Kanhangad, Kochi, Bengaluru',
    fieldNeed: 'What Do You Need?',
    needs: ['New Rolling Shutter', 'Buy Shutter Materials', 'Shutter Fitting & Installation', 'Motorized Shutter'],
    fieldNote: 'Approximate Size or Note (Optional)',
    fieldNotePlaceholder: 'e.g. 2 shop shutters, roughly 10 × 8 ft',
    formSubmit: 'Continue to Request Call Back',
    formErrorName: 'Please enter your name.',
    formErrorPhone: 'Please enter a valid 10-digit mobile number.',
    formErrorPlace: 'Please enter your place or town in Kerala or South India.',
    formSuccessTitle: 'Ready to Send Your Request',
    formSuccessDesc:
      'For the quickest response, tap the green button below to send your details straight to our WhatsApp, or press Call Now.',
    formSendNowWa: 'Send Now on WhatsApp',
    formReset: 'Edit Details',

    footerNote:
      'Quality galvanized iron rolling shutters in every thickness 18G–22G, all shutter materials and spare parts, motorized shutters and new fitting. Based in Athinhal, Kanhangad, delivering across Kerala and South India.',
    footerQuickLinks: 'Quick Links',
    footerDirect: 'Direct Contact',
    footerRights: 'All rights reserved.',

    mobileCall: 'Call Now',
    mobileWa: 'WhatsApp',
  },
  ml: {
    topHours: 'തിങ്കൾ – ശനി: രാവിലെ 9:00 – വൈകിട്ട് 6:00',
    topSubHours: 'ഞായർ: അവധി',
    tagline: 'വിശ്വസിക്കാവുന്ന ശക്തി. ഉറപ്പുള്ള സുരക്ഷ.',
    langSwitch: 'English',
    langAria: 'Switch website language to English',
    brandSub: 'അതിഞ്ഞാൽ, കാഞ്ഞങ്ങാട്',
    navShutters: 'ഷട്ടറുകൾ',
    navMaterials: 'മെറ്റീരിയലുകൾ',
    navEstimator: 'അളവ് കണക്കാക്കാം',
    navContact: 'ബന്ധപ്പെടാൻ',
    menuOpen: 'മെനു',
    menuClose: 'അടയ്ക്കുക',
    callLabel: 'വിളിക്കാം',

    heroEyebrow: 'അതിഞ്ഞാൽ, കാഞ്ഞങ്ങാട് · ഷട്ടർ മെറ്റീരിയൽസ് & ഫിറ്റിംഗ്',
    heroTitle: 'ഉറപ്പുള്ള റോളിംഗ് ഷട്ടറുകളും ഫിറ്റിംഗ് മെറ്റീരിയലുകളും',
    heroSubtitle:
      'തുരുമ്പ് പിടിക്കാത്ത GI റോളിംഗ് ഷട്ടറുകൾ, എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും സ്പെയർ പാർട്സുകളും, പുതിയ ഫിറ്റിംഗും — കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും വേഗത്തിൽ ഡെലിവറി. ശക്തിയും സുരക്ഷയും ഉറപ്പ്.',
    heroCallCta: 'വിളിക്കൂ: +91 98471 33527',
    heroWaCta: 'വാട്സ്ആപ്പ് ചെയ്യാം',
    heroWaMessage:
      'നമസ്കാരം (സ്റ്റീൽ ഗാർണേഴ്സ്), റോളിംഗ് ഷട്ടർ / മെറ്റീരിയൽ വിവരങ്ങൾ അറിയാൻ ആഗ്രഹിക്കുന്നു.',
    heroCaptionTop: 'ഗാൽവനൈസ്ഡ് അയൺ റോളിംഗ് ഷട്ടറുകൾ',
    heroCaptionSub: 'തുരുമ്പ് പിടിക്കാത്ത മികച്ച സ്റ്റീൽ',
    heroFact1Title: 'എല്ലാ കനവും സ്റ്റോക്കിൽ',
    heroFact1Sub: '18G, 19G, 20G, 21G, 22G',
    heroFact2Title: 'മൊത്തവും ചില്ലറയുമായി',
    heroFact2Sub: 'പട്ടി, സ്പ്രിംഗ്, ചാനൽ & ലോക്കുകൾ',
    heroFact3Title: 'വേഗത്തിലുള്ള ഡെലിവറി',
    heroFact3Sub: 'കേരളത്തിലും ദക്ഷിണേന്ത്യയിലും',

    trust1Title: 'നേരിട്ടുള്ള മേൽനോട്ടം',
    trust1Sub: 'ഉടമയുമായി നേരിട്ട് സംസാരിക്കാം',
    trust2Title: 'കേരളത്തിലെ മഴയ്ക്ക് അനുയോജ്യം',
    trust2Sub: 'തുരുമ്പെടുക്കാത്ത മികച്ച GI സ്റ്റീൽ',
    trust3Title: 'കൃത്യമായ ഷീറ്റ് ഗേജ്',
    trust3Sub: 'ഫിറ്റിംഗിന് മുമ്പ് കനം നേരിട്ട് പരിശോധിക്കാം',
    trust4Title: 'മെറ്റീരിയൽ + ഫിറ്റിംഗ്',
    trust4Sub: 'എല്ലാം അതിഞ്ഞാലിലെ ഒരു കടയിൽ തന്നെ',

    shuttersEyebrow: 'ഞങ്ങളുടെ സേവനങ്ങൾ',
    shuttersTitle: 'ഷട്ടറുകൾ, മെറ്റീരിയലുകൾ & ഫിറ്റിംഗ്',
    shuttersSubtitle:
      'കടകൾക്കും ഷോറൂമുകൾക്കും ഗോഡൗണുകൾക്കും വീടുകൾക്കും അനുയോജ്യമായ ഷട്ടറുകൾ. ഇന്നത്തെ വില അറിയാൻ വാട്സ്ആപ്പ് ബട്ടൺ അമർത്തുക.',
    filterAll: 'എല്ലാം കാണുക',
    filterShop: 'കടകൾക്ക്',
    filterHeavy: 'വലിയ ഷട്ടറുകൾ',
    filterMaterials: 'മെറ്റീരിയലുകളും സ്പെയറുകളും',
    askRateWa: 'വില വാട്സ്ആപ്പിൽ ചോദിക്കാം',
    callShop: 'വിളിക്കാം',

    materialsEyebrow: 'മെറ്റീരിയൽസ് & സ്പെയർ പാർട്സ്',
    materialsTitle: 'എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും സ്റ്റോക്കുണ്ട്',
    materialsSubtitle:
      'കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും കോൺട്രാക്ടർമാർക്കും വെൽഡർമാർക്കും കെട്ടിട ഉടമകൾക്കും ഷട്ടർ സാമഗ്രികൾ ലഭ്യമാക്കുന്നു. അതിഞ്ഞാലിലെ കടയിൽ നിന്ന് മുഴുവൻ ഷട്ടർ സെറ്റോ സ്പെയർ പാർട്സോ വാങ്ങാം.',
    tabWarehouse: 'സ്റ്റീൽ പട്ടികളും ചാനലുകളും',
    thicknessLabel: 'എല്ലാ കനവും ലഭ്യം:',
    tabSpares: 'സ്പ്രിംഗ്, ലോക്ക് & പാർട്സുകൾ',
    bulkTitle: 'മൊത്തമായി സാധനങ്ങൾ ആവശ്യമുണ്ടോ?',
    bulkDesc:
      'നിങ്ങളുടെ ലിസ്റ്റ് വാട്സ്ആപ്പ് ചെയ്യുകയോ നേരിട്ട് വിളിക്കുകയോ ചെയ്യുക. കൃത്യമായി തയ്യാറാക്കി നൽകുന്നതാണ്.',
    bulkCta: 'ലിസ്റ്റ് വാട്സ്ആപ്പ് ചെയ്യാം',
    bulkWaMsg:
      'നമസ്കാരം (സ്റ്റീൽ ഗാർണേഴ്സ്), ഷട്ടർ മെറ്റീരിയലുകളുടെ വിലയും സ്റ്റോക്കും അറിയാൻ താൽപര്യമുണ്ട്.',
    colItem: 'സാധനം / സ്പെയർ പാർട്ട്',
    colSpec: 'ലഭ്യമായ അളവ് / ഗേജ്',
    colAction: 'വില അറിയാൻ',
    inquireBtn: 'ചോദിക്കാം',

    ownerEyebrow: 'വിശ്വസ്തമായ നേരിട്ടുള്ള ഇടപാട്',
    ownerTitle: 'ഇടനിലക്കാരില്ല: ഉടമയുമായി നേരിട്ട് സംസാരിക്കാം',
    ownerQuote:
      '“എല്ലാ ദിവസവും രാവിലെ തുറക്കുകയും രാത്രി കട പൂട്ടി വിശ്വസിച്ച് വീട്ടിലേക്ക് പോകുകയും ചെയ്യുന്ന സുരക്ഷയാണ് ഒരു ഷട്ടർ. നിങ്ങൾ പണം നൽകുന്ന അതേ ഗേജ് ഷീറ്റും ഉറപ്പുള്ള സ്പ്രിംഗും പൂട്ടും കൃത്യതയോടെ ഘടിപ്പിച്ചു നൽകുകയാണ് ഞങ്ങളുടെ ഉറപ്പ്.”',
    ownerRole: 'ഉടമ, സ്റ്റീൽ ഗാർണേഴ്സ് · അതിഞ്ഞാൽ, കാഞ്ഞങ്ങാട്',
    ownerPoints: [
      'ഘടിപ്പിക്കുന്നതിന് മുമ്പ് ഷീറ്റിന്റെ കനം നേരിട്ട് ബോധ്യപ്പെടുത്തുന്നു',
      'മെറ്റീരിയലും കൂലിയും ഉൾപ്പെടെ വ്യക്തമായ വില വിവരം',
      'ശബ്ദമില്ലാതെ എളുപ്പത്തിൽ ഉയർത്താൻ കൃത്യമായ ഫിറ്റിംഗ്',
      'ഡെലിവറിയ്ക്കും ഫിറ്റിംഗിനും ഫോണിൽ സഹായം ലഭ്യം',
    ],
    ownerCallCta: 'ഉടമയുമായി സംസാരിക്കാം',
    processHeading: 'ഓർഡർ ചെയ്യുന്നത് വളരെ എളുപ്പമാണ്: 3 ഘട്ടങ്ങൾ',
    steps: [
      {
        num: '01',
        title: 'വിളിക്കുകയോ വാട്സ്ആപ്പ് ചെയ്യുകയോ',
        desc: '+91 98471 33527 എന്ന നമ്പറിൽ ഏകദേശ അളവോ ആവശ്യമായ മെറ്റീരിയലുകളോ ഡെലിവറി സ്ഥലമോ അറിയിക്കുക.',
      },
      {
        num: '02',
        title: 'ഓർഡറും വിലയും ഉറപ്പാക്കുക',
        desc: 'ഡിസ്പാച്ചിന് മുമ്പ് കൃത്യമായ ആകെ വില, ഷീറ്റ് കനം, ഡെലിവറി സമയം എന്നിവ ഉറപ്പാക്കും.',
      },
      {
        num: '03',
        title: 'വേഗത്തിലുള്ള ഡെലിവറിയും ഫിറ്റിംഗും',
        desc: 'ശരിയായ ഗേജിലുള്ള ഷട്ടറുകളും മെറ്റീരിയലുകളും കൃത്യസമയത്ത് എത്തിച്ച് ലോക്ക്, ഗ്രീസിംഗ്, ബാലൻസ് പരിശോധനയോടെ ശരിയായി ഘടിപ്പിച്ചു നൽകും.',
      },
    ],

    estEyebrow: 'എളുപ്പമുള്ള അളവ് കാൽക്കുലേറ്റർ',
    estTitle: 'ഷട്ടർ അളവ് കണക്കാക്കി വാട്സ്ആപ്പ് ചെയ്യാം',
    estSubtitle:
      'താഴെ ഏകദേശ വീതിയും ഉയരവും അടിയിൽ (feet) നൽകുക. ആകെ സ്ക്വയർ ഫീറ്റും അനുയോജ്യമായ ഷീറ്റ് കനവും ഇവിടെ കാണാം.',
    estPresetsLabel: 'സാധാരണ കട അളവുകൾ (തൊട്ടു തിരഞ്ഞെടുക്കാം):',
    estWidthLabel: 'വീതി (അടി / ft)',
    estHeightLabel: 'ഉയരം (അടി / ft)',
    estTypeLabel: 'ഷട്ടർ ഇനം തിരഞ്ഞെടുക്കുക:',
    estQtyLabel: 'എത്ര ഷട്ടറുകൾ വേണം?',
    estSlipHeader: 'നിങ്ങളുടെ ഷട്ടർ വിവരങ്ങൾ',
    estSlipSub: 'സ്റ്റീൽ ഗാർണേഴ്സ് · അതിഞ്ഞാൽ, കാഞ്ഞങ്ങാട്',
    estRowType: 'ഷട്ടർ ഇനം',
    estRowSingleSize: 'അളവ് (വീതി × ഉയരം)',
    estRowQty: 'എണ്ണം',
    estRowTotalArea: 'ആകെ വിസ്തീർണ്ണം',
    estRowGauge: 'നിർദ്ദേശിക്കുന്ന സ്റ്റീൽ',
    estRowLift: 'പ്രവർത്തന രീതി',
    estSqFt: 'സ്ക്വ. ഫീറ്റ്',
    estFeet: 'അടി',
    estRateNote:
      'സ്റ്റീൽ വില ദിവസേന മാറുന്നതിനാൽ ഇന്നത്തെ കൃത്യമായ നിരക്ക് അറിയാൻ ഈ വിവരം വാട്സ്ആപ്പ് ചെയ്യുക. 18G, 19G, 20G, 21G, 22G എന്നിങ്ങനെ എല്ലാ കനവും ലഭ്യമാണ്; ഡിസ്പാച്ചിന് മുമ്പ് കനവും ഡെലിവറി സമയവും ഉറപ്പാക്കും.',
    estSendWa: 'വിവരങ്ങൾ വാട്സ്ആപ്പ് ചെയ്യാം',
    estWideTip:
      'വീതിയോ ഉയരമോ കൂടുതലുള്ളതിനാൽ എളുപ്പത്തിനും സുരക്ഷയ്ക്കുമായി 18 ഗേജ് സ്റ്റീലും ഗിയർ അല്ലെങ്കിൽ മോട്ടോർ സംവിധാനവും നല്ലതായിരിക്കും.',

    faqEyebrow: 'സാധാരണ സംശയങ്ങൾ',
    faqTitle: 'വിളിക്കുന്നതിന് മുമ്പ് അറിയേണ്ട കാര്യങ്ങൾ',

    contactEyebrow: 'കടയിലേക്ക് വരാം അല്ലെങ്കിൽ വിളിക്കാം',
    contactTitle: 'ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ',
    contactSubtitle:
      'കാഞ്ഞങ്ങാട് അതിഞ്ഞാലിലെ കടയിൽ നേരിട്ട് വരാം. കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും ഷട്ടറുകളും എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും ഡെലിവറി ചെയ്യുന്നു; നമ്പർ നൽകിയാൽ ഞങ്ങൾ തിരിച്ചു വിളിക്കും.',
    ownerDisplay: 'ഉടമ',
    labelOwner: 'ഉടമ / ഉടമസ്ഥൻ',
    labelPhone: 'ഫോൺ & വാട്സ്ആപ്പ്',
    copyNumber: 'നമ്പർ കോപ്പി ചെയ്യുക',
    copiedNumber: 'കോപ്പി ചെയ്തു!',
    labelAddress: 'കടയുടെ വിലാസം',
    labelHours: 'പ്രവർത്തന സമയം',
    hoursDetail: 'തിങ്കൾ – ശനി: രാവിലെ 9:00 – വൈകിട്ട് 6:00',
    hoursSunday: 'ഞായർ: അവധി',
    labelAreas: 'സേവനം ലഭിക്കുന്ന സ്ഥലങ്ങൾ',
    openMaps: 'ഗൂഗിൾ മാപ്പിൽ കാണുക',

    formTitle: 'തിരിച്ചു വിളിക്കാൻ നമ്പർ നൽകാം',
    formSub: 'താഴെ വിവരങ്ങൾ നൽകുക: വെറും 30 സെക്കൻഡ് മതി.',
    fieldName: 'നിങ്ങളുടെ പേര്',
    fieldNamePlaceholder: 'ഉദാ: രാജേഷ് / അബ്ദുൽ റസാഖ്',
    fieldPhone: 'മൊബൈൽ നമ്പർ',
    fieldPhonePlaceholder: 'ഉദാ: 98471 XXXXX',
    fieldPlace: 'സ്ഥലം',
    fieldPlacePlaceholder: 'ഉദാ: കാഞ്ഞങ്ങാട്, കൊച്ചി, ബെംഗളൂരു',
    fieldNeed: 'എന്താണ് ആവശ്യം?',
    needs: ['പുതിയ ഷട്ടർ', 'എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും', 'ഷട്ടർ ഫിറ്റിംഗ്', 'മോട്ടോറൈസ്ഡ് ഷട്ടർ'],
    fieldNote: 'ഏകദേശ അളവ് / കുറിപ്പ് (നിർബന്ധമില്ല)',
    fieldNotePlaceholder: 'ഉദാ: 2 കട ഷട്ടർ, ഏകദേശം 10 × 8 അടി',
    formSubmit: 'വിവരം തയ്യാറാക്കുക',
    formErrorName: 'ദയവായി നിങ്ങളുടെ പേര് നൽകുക.',
    formErrorPhone: 'ദയവായി ശരിയായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.',
    formErrorPlace: 'ദയവായി കേരളത്തിലോ ദക്ഷിണേന്ത്യയിലോ ഉള്ള നിങ്ങളുടെ സ്ഥലം നൽകുക.',
    formSuccessTitle: 'സന്ദേശം അയയ്ക്കാൻ തയ്യാറാണ്',
    formSuccessDesc:
      'വേഗത്തിൽ മറുപടി ലഭിക്കാൻ താഴെയുള്ള പച്ച ബട്ടൺ അമർത്തി വാട്സ്ആപ്പ് വഴി ഞങ്ങൾക്ക് അയയ്ക്കുക, അല്ലെങ്കിൽ നേരിട്ട് വിളിക്കുക.',
    formSendNowWa: 'ഇപ്പോൾ വാട്സ്ആപ്പിൽ അയയ്ക്കാം',
    formReset: 'തിരുത്താൻ',

    footerNote:
      'കാഞ്ഞങ്ങാട് അതിഞ്ഞാലിൽ നിന്ന് കേരളത്തിലുടനീളവും ദക്ഷിണേന്ത്യയിലും 18G മുതൽ 22G വരെ എല്ലാ കനത്തിലും ഗുണമേന്മയുള്ള GI റോളിംഗ് ഷട്ടറുകൾ, എല്ലാ ഷട്ടർ മെറ്റീരിയലുകളും സ്പെയർ പാർട്സുകളും, മോട്ടോറൈസ്ഡ് ഷട്ടറുകൾ, പുതിയ ഫിറ്റിംഗ് എന്നിവ ഡെലിവറി ചെയ്യുന്നു.',
    footerQuickLinks: 'പ്രധാന ഭാഗങ്ങൾ',
    footerDirect: 'നേരിട്ട് ബന്ധപ്പെടാൻ',
    footerRights: 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',

    mobileCall: 'വിളിക്കൂ',
    mobileWa: 'വാട്സ്ആപ്പ്',
  },
} as const;
