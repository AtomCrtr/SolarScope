import type { SiteLocale } from '@/lib/i18n/paths'
import type { SolarBotSourceId } from '@/lib/content/solarbot-sources'

type Localized = Record<SiteLocale, string>
export type SolarBotTheme = 'stars' | 'planets' | 'moon' | 'rocks' | 'exploration'

export type SolarBotTopic = {
  id: string
  theme: SolarBotTheme
  question: Localized
  answer: Localized
  /** Each entry lists words that must all be in the question. `*` accepts any ending. */
  match: string[]
  sources: SolarBotSourceId[]
}

export const SOLARBOT_THEMES: Array<{ id: SolarBotTheme; label: Localized }> = [
  { id: 'stars', label: { fr: 'Soleil, étoiles et Univers', en: 'Sun, stars and Universe' } },
  { id: 'planets', label: { fr: 'Planètes', en: 'Planets' } },
  { id: 'moon', label: { fr: 'Lune et éclipses', en: 'Moon and eclipses' } },
  { id: 'rocks', label: { fr: 'Astéroïdes, comètes et météorites', en: 'Asteroids, comets and meteorites' } },
  { id: 'exploration', label: { fr: 'Fusées, astronautes et télescopes', en: 'Rockets, astronauts and telescopes' } },
]

/** Prepared answers. Every fact comes from the official pages named in `sources`. */
export const SOLARBOT_TOPICS: SolarBotTopic[] = [
  // Sun, stars and Universe
  {
    id: 'stars-shine', theme: 'stars', sources: ['stars'],
    question: { fr: 'Pourquoi les étoiles brillent-elles ?', en: 'Why do stars shine?' },
    match: ['etoile brill*', 'soleil brill*', 'star shin*', 'sun shin*', 'fusion'],
    answer: {
      fr: 'Au cœur d’une étoile, il fait si chaud et tout est si serré que de minuscules morceaux d’hydrogène s’assemblent pour former de l’hélium. On appelle cela la **fusion nucléaire**. Elle libère énormément d’énergie : c’est elle qui fait briller l’étoile. Notre Soleil brille de la même façon.',
      en: 'In the heart of a star, it is so hot and everything is so squeezed that tiny bits of hydrogen join together to make helium. This is called **nuclear fusion**. It releases a huge amount of energy, and that makes the star shine. Our Sun shines in the same way.',
    },
  },
  {
    id: 'star', theme: 'stars', sources: ['stars', 'lightYear', 'sun'],
    question: { fr: 'C’est quoi, une étoile ?', en: 'What is a star?' },
    match: ['etoile', 'star', 'etoile proche', 'closest star', 'nearest star'],
    answer: {
      fr: 'Une étoile est une **énorme boule de gaz très chaud** qui fabrique sa propre lumière. L’étoile la plus proche de nous est le **Soleil** ! Ensuite vient Proxima du Centaure, à un peu plus de 4 années-lumière. Les autres étoiles paraissent minuscules seulement parce qu’elles sont très loin.',
      en: 'A star is a **huge ball of very hot gas** that makes its own light. The closest star to us is the **Sun**! Next comes Proxima Centauri, a little over 4 light-years away. The other stars only look tiny because they are very far away.',
    },
  },
  {
    id: 'star-birth', theme: 'stars', sources: ['stars'],
    question: { fr: 'Comment naît une étoile ?', en: 'How is a star born?' },
    match: ['etoile nait', 'etoile naissance', 'etoile naissent', 'etoile form*', 'star born', 'star birth', 'star form*', 'nebul*'],
    answer: {
      fr: 'Une étoile naît dans un immense nuage froid de gaz et de poussière. La **gravité** rassemble peu à peu la matière en une boule. Plus elle se serre, plus son centre chauffe. Quand il devient assez chaud, la fusion nucléaire démarre et l’étoile se met à briller. Ces nuages sont parfois surnommés « pouponnières d’étoiles ».',
      en: 'A star is born in a huge, cold cloud of gas and dust. **Gravity** slowly pulls the material together into a ball. The tighter it gets, the hotter its centre becomes. When it is hot enough, nuclear fusion starts and the star begins to shine. These clouds are sometimes called “stellar nurseries”.',
    },
  },
  {
    id: 'star-death', theme: 'stars', sources: ['stars'],
    question: { fr: 'Comment meurt une étoile ?', en: 'How does a star die?' },
    match: ['etoile meur*', 'etoile mour*', 'etoile mort*', 'etoile explos*', 'star die*', 'star death', 'star explo*', 'supernova*'],
    answer: {
      fr: 'Cela dépend de sa masse. Une étoile comme le Soleil gonfle, puis perd doucement ses couches extérieures. Une étoile très massive finit dans une énorme explosion : une **supernova**. Il peut rester un cœur minuscule et très lourd, appelé étoile à neutrons, ou un trou noir.',
      en: 'It depends on its mass. A star like the Sun swells up, then gently loses its outer layers. A very massive star ends in a huge explosion called a **supernova**. What is left can be a tiny, very heavy core, called a neutron star, or a black hole.',
    },
  },
  {
    id: 'sun', theme: 'stars', sources: ['sun', 'lightYear'],
    question: { fr: 'C’est quoi, le Soleil ?', en: 'What is the Sun?' },
    match: ['soleil', 'sun', 'soleil planete', 'sun planet', 'soleil etoile', 'sun star', 'age soleil', 'old sun', 'soleil taille', 'big sun'],
    answer: {
      fr: 'Le Soleil est une **étoile** : une immense boule de gaz très chaud. Il est si grand qu’il faudrait 1,3 million de Terres pour le remplir. Il se trouve à environ 150 millions de kilomètres de nous. Sa lumière met un peu plus de 8 minutes pour arriver ! Ne le regarde jamais directement : il peut blesser tes yeux.',
      en: 'The Sun is a **star**: a huge ball of very hot gas. It is so big that it would take 1.3 million Earths to fill it. It is about 150 million kilometres away from us. Its light takes a little over 8 minutes to reach us! Never look straight at it: it can hurt your eyes.',
    },
  },
  {
    id: 'sun-heat', theme: 'stars', sources: ['sun'],
    question: { fr: 'Quelle est la température du Soleil ?', en: 'How hot is the Sun?' },
    match: ['temperature soleil', 'soleil chaud', 'soleil degre', 'chaleur soleil', 'temperature sun', 'hot sun', 'sun degree'],
    answer: {
      fr: 'La surface du Soleil est à environ **5 500 °C**. Son centre est bien plus chaud : environ **15 millions de degrés** ! C’est là que l’énergie du Soleil est fabriquée.',
      en: 'The surface of the Sun is about **5,500 °C**. Its centre is much hotter: about **15 million degrees**! That is where the Sun’s energy is made.',
    },
  },
  {
    id: 'sun-end', theme: 'stars', sources: ['sun', 'stars'],
    question: { fr: 'Le Soleil va-t-il s’éteindre un jour ?', en: 'Will the Sun go out one day?' },
    match: ['soleil etein*', 'soleil mour*', 'soleil meur*', 'soleil mort', 'soleil explos*', 'soleil fin', 'sun die', 'sun out', 'sun explo*', 'sun end'],
    answer: {
      fr: 'Oui, mais pas avant **plusieurs milliards d’années** : pas d’inquiétude ! Quand il n’aura plus assez d’hydrogène à fusionner dans son centre, le Soleil gonflera et deviendra une « géante rouge ». Ensuite, il perdra ses couches extérieures.',
      en: 'Yes, but not for **several billion years**, so there is no need to worry! When it runs short of hydrogen to fuse in its centre, the Sun will swell into a “red giant”. After that, it will lose its outer layers.',
    },
  },
  {
    id: 'solar-flares', theme: 'stars', sources: ['sunActivity', 'spaceWeather'],
    question: { fr: 'C’est quoi, une éruption solaire ?', en: 'What is a solar flare?' },
    match: ['eruption solaire', 'eruption soleil', 'eruption', 'tache solaire', 'tache soleil', 'tempete solaire', 'meteo spatiale', 'vent solaire', 'solar flare', 'flare', 'sunspot', 'solar storm', 'space weather', 'solar wind'],
    answer: {
      fr: 'Une éruption solaire est une **explosion soudaine d’énergie** près de la surface du Soleil. Elle arrive souvent près des taches solaires, des zones un peu plus froides qui paraissent sombres. Les plus fortes tempêtes solaires peuvent gêner des réseaux électriques sur Terre. Des scientifiques surveillent donc le Soleil chaque jour.',
      en: 'A solar flare is a **sudden explosion of energy** near the surface of the Sun. It often happens near sunspots, which are slightly cooler areas that look dark. The strongest solar storms can disturb power grids on Earth. That is why scientists watch the Sun every day.',
    },
  },
  {
    id: 'auroras', theme: 'stars', sources: ['auroras'],
    question: { fr: 'Comment se forment les aurores polaires ?', en: 'What makes the northern lights?' },
    match: ['aurore', 'aurore polaire', 'aurore boreale', 'aurora', 'northern light', 'southern light'],
    answer: {
      fr: 'De minuscules particules venues de l’espace, souvent envoyées par le Soleil, frappent les gaz de notre atmosphère. Ces gaz reçoivent de l’énergie, puis brillent. L’oxygène donne la couleur **verte**, la plus courante. On voit surtout les aurores près des pôles, car le champ magnétique de la Terre y guide les particules.',
      en: 'Tiny particles from space, often sent by the Sun, hit the gases in our atmosphere. The gases gain energy, then glow. Oxygen gives the **green** colour, the most common one. Auroras are mostly seen near the poles, because Earth’s magnetic field guides the particles there.',
    },
  },
  {
    id: 'constellations', theme: 'stars', sources: ['constellations'],
    question: { fr: 'C’est quoi, une constellation ?', en: 'What is a constellation?' },
    match: ['constellation', 'grande ourse', 'big dipper', 'dessin etoile'],
    answer: {
      fr: 'Une constellation est un **groupe d’étoiles** dans lequel on imagine un dessin, comme un animal ou un personnage. Les astronomes en reconnaissent officiellement **88**. Celles que tu peux voir changent selon la saison et l’endroit où tu te trouves sur Terre.',
      en: 'A constellation is a **group of stars** in which people imagine a picture, such as an animal or a hero. Astronomers officially recognise **88** of them. The ones you can see change with the season and with where you are on Earth.',
    },
  },
  {
    id: 'black-hole', theme: 'stars', sources: ['blackHoles'],
    question: { fr: 'C’est quoi, un trou noir ?', en: 'What is a black hole?' },
    match: ['trou noir', 'black hole'],
    answer: {
      fr: 'Un trou noir est un endroit où énormément de matière est serrée dans un tout petit espace. Sa **gravité** est si forte que rien ne peut en ressortir, pas même la lumière. La limite à ne pas franchir s’appelle **l’horizon**. Certains trous noirs naissent quand une étoile très massive explose. Il y en a un géant au centre de notre galaxie : Sagittarius A*.',
      en: 'A black hole is a place where a huge amount of matter is packed into a tiny space. Its **gravity** is so strong that nothing can get back out, not even light. The point of no return is called the **event horizon**. Some black holes are born when a very massive star explodes. There is a giant one at the centre of our galaxy: Sagittarius A*.',
    },
  },
  {
    id: 'black-hole-danger', theme: 'stars', sources: ['blackHoles'],
    question: { fr: 'Un trou noir peut-il avaler la Terre ?', en: 'Can a black hole swallow the Earth?' },
    match: ['trou noir terre', 'trou noir aval*', 'trou noir aspir*', 'trou noir danger*', 'trou noir mang*', 'black hole earth', 'black hole swallow', 'black hole suck', 'black hole danger*', 'black hole eat'],
    answer: {
      fr: 'Pas d’inquiétude : le trou noir connu le plus proche est à environ **1 500 années-lumière**, c’est extrêmement loin. Et un trou noir n’est pas un aspirateur. De loin, il attire les objets comme le ferait n’importe quel astre de même masse. Il faut s’en approcher beaucoup pour ne plus pouvoir repartir.',
      en: 'No need to worry: the nearest known black hole is about **1,500 light-years** away, which is extremely far. And a black hole is not a vacuum cleaner. From far away, it pulls on things just like any other object with the same mass. You would have to get very close to be unable to leave.',
    },
  },
  {
    id: 'galaxy', theme: 'stars', sources: ['galaxies'],
    question: { fr: 'Qu’est-ce qu’une galaxie ?', en: 'What is a galaxy?' },
    match: ['galaxie', 'voie lactee', 'andromede', 'galaxy', 'galaxies', 'milky way', 'andromeda'],
    answer: {
      fr: 'Une galaxie est un immense groupe d’étoiles, de planètes, de gaz et de poussière, retenus ensemble par la **gravité**. La nôtre s’appelle la **Voie lactée**. Elle a une forme de spirale, et sa lumière met plus de 100 000 ans pour la traverser. Notre grande voisine s’appelle Andromède.',
      en: 'A galaxy is a huge group of stars, planets, gas and dust, held together by **gravity**. Ours is called the **Milky Way**. It is shaped like a spiral, and light takes more than 100,000 years to cross it. Our big neighbour is called Andromeda.',
    },
  },
  {
    id: 'big-bang', theme: 'stars', sources: ['bigBang'],
    question: { fr: 'Comment l’Univers a-t-il commencé ?', en: 'How did the Universe begin?' },
    match: ['univers', 'univers commenc*', 'univers age', 'big bang', 'universe', 'universe beg*', 'universe start', 'universe old'],
    answer: {
      fr: 'D’après les scientifiques, l’Univers était au début très petit et très chaud. Il y a environ **13,8 milliards d’années**, il s’est mis à grandir : on appelle cela le **Big Bang**. En refroidissant, il a laissé se former les premières étoiles, puis les galaxies. Il grandit encore aujourd’hui.',
      en: 'Scientists think the Universe was very small and very hot at first. About **13.8 billion years ago**, it began to grow: this is called the **Big Bang**. As it cooled, the first stars could form, and then galaxies. It is still growing today.',
    },
  },
  {
    id: 'light-year', theme: 'stars', sources: ['lightYear'],
    question: { fr: 'C’est quoi, une année-lumière ?', en: 'What is a light-year?' },
    match: ['annee lumiere', 'light year', 'vitesse lumiere', 'speed light'],
    answer: {
      fr: 'Malgré son nom, une année-lumière mesure une **distance**, pas une durée. C’est le chemin que la lumière parcourt en un an : environ **9 000 milliards de kilomètres**. Elle est bien pratique pour parler des étoiles, car elles sont vraiment très loin.',
      en: 'Despite its name, a light-year measures a **distance**, not a time. It is how far light travels in one year: about **9 trillion kilometres**. It is very handy for talking about stars, because they are really far away.',
    },
  },
  {
    id: 'gravity', theme: 'stars', sources: ['gravity'],
    question: { fr: 'C’est quoi, la gravité ?', en: 'What is gravity?' },
    match: ['gravite', 'pesanteur', 'attraction', 'gravity'],
    answer: {
      fr: 'La gravité est une **force invisible** qui attire les objets les uns vers les autres. Elle te garde les pieds sur Terre et fait tomber un ballon. Elle garde aussi les planètes autour du Soleil. Plus un objet a de masse, plus il attire. Plus on s’éloigne, plus la force faiblit.',
      en: 'Gravity is an **invisible force** that pulls objects towards each other. It keeps your feet on the ground and makes a ball fall. It also keeps the planets going around the Sun. The more mass an object has, the more it pulls. The farther away you go, the weaker the pull.',
    },
  },
  {
    id: 'sound', theme: 'stars', sources: ['sound'],
    question: { fr: 'Y a-t-il du bruit dans l’espace ?', en: 'Is there sound in space?' },
    match: ['bruit espace', 'son espace', 'bruit', 'entend* espace', 'silence espace', 'sound space', 'sound', 'hear space', 'noise space'],
    answer: {
      fr: 'Presque partout, non. Le son est une vibration qui a besoin de matière pour voyager, comme l’air ou l’eau. Or, l’espace est **presque vide**. Il existe des exceptions : dans certains groupes de galaxies remplis de gaz, des ondes sonores circulent, mais elles sont bien trop graves pour nos oreilles.',
      en: 'Almost everywhere, no. Sound is a vibration that needs matter to travel through, such as air or water. But space is **almost empty**. There are exceptions: in some groups of galaxies filled with gas, sound waves do travel, but they are far too low for our ears.',
    },
  },
  {
    id: 'exoplanets', theme: 'stars', sources: ['exoplanets'],
    question: { fr: 'C’est quoi, une exoplanète ?', en: 'What is an exoplanet?' },
    match: ['exoplanete', 'exoplanet', 'planete autre etoile', 'planet other star'],
    answer: {
      fr: 'Une exoplanète est une planète située **en dehors de notre Système solaire**. La plupart tournent autour d’une autre étoile que le Soleil. Les scientifiques en ont confirmé plus de **6 000**. On en découvre beaucoup quand elles passent devant leur étoile et cachent un tout petit peu de sa lumière.',
      en: 'An exoplanet is a planet **outside our Solar System**. Most of them orbit a star other than the Sun. Scientists have confirmed more than **6,000**. Many are found when they pass in front of their star and hide a tiny bit of its light.',
    },
  },
  {
    id: 'aliens', theme: 'stars', sources: ['lifeSearch'],
    question: { fr: 'Les extraterrestres existent-ils ?', en: 'Do aliens exist?' },
    match: ['extraterrestre', 'extra terrestre', 'alien', 'vie ailleurs', 'vie espace', 'vie autre planete', 'vie univers', 'life space', 'life other planet', 'life universe'],
    answer: {
      fr: 'Personne ne le sait encore. Pour le moment, **aucune preuve de vie** n’a été trouvée ailleurs que sur Terre. Mais il existe énormément de planètes dans notre galaxie, et les scientifiques continuent de chercher. Dire « on ne sait pas encore », c’est aussi faire de la science !',
      en: 'Nobody knows yet. So far, **no evidence of life** has been found anywhere other than on Earth. But there are a great many planets in our galaxy, and scientists keep looking. Saying “we do not know yet” is part of science too!',
    },
  },

  // Planets
  {
    id: 'planet-count', theme: 'planets', sources: ['planets'],
    question: { fr: 'Combien y a-t-il de planètes dans le Système solaire ?', en: 'How many planets are in the Solar System?' },
    match: ['combien planete', 'planete', 'systeme solaire', 'liste planete', 'nom planete', 'many planet', 'planet', 'solar system'],
    answer: {
      fr: 'Il y en a **huit**. En partant du Soleil : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune. Les quatre premières sont rocheuses. Les quatre autres sont des géantes. Il existe aussi des planètes naines, comme Pluton.',
      en: 'There are **eight**. Starting from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The first four are rocky. The other four are giants. There are also dwarf planets, such as Pluto.',
    },
  },
  {
    id: 'mercury', theme: 'planets', sources: ['mercury'],
    question: { fr: 'Quelle est la plus petite planète ?', en: 'Which is the smallest planet?' },
    match: ['petite planete', 'mercure', 'planete proche soleil', 'planete rapide', 'small* planet', 'mercury', 'planet closest sun', 'fast* planet'],
    answer: {
      fr: 'C’est **Mercure**. Elle est à peine plus grande que notre Lune. C’est aussi la planète la plus proche du Soleil et la plus rapide : elle en fait le tour en 88 jours. Le jour, il peut y faire 430 °C.',
      en: 'It is **Mercury**. It is only slightly larger than our Moon. It is also the closest planet to the Sun and the fastest: it goes around it in 88 days. In the daytime, it can reach 430 °C.',
    },
  },
  {
    id: 'venus', theme: 'planets', sources: ['venus'],
    question: { fr: 'Quelle est la planète la plus chaude ?', en: 'Which is the hottest planet?' },
    match: ['planete chaude', 'venus', 'hot* planet'],
    answer: {
      fr: 'C’est **Vénus**, même si Mercure est plus proche du Soleil. Son atmosphère très épaisse garde la chaleur comme une couverture. Il y fait environ **467 °C** : assez pour faire fondre du plomb ! Vénus tourne aussi à l’envers : là-bas, le Soleil se lève à l’ouest.',
      en: 'It is **Venus**, even though Mercury is closer to the Sun. Its very thick atmosphere keeps the heat in like a blanket. It is about **467 °C** there: hot enough to melt lead! Venus also spins backwards: there, the Sun rises in the west.',
    },
  },
  {
    id: 'earth', theme: 'planets', sources: ['earth'],
    question: { fr: 'Pourquoi la Terre est-elle spéciale ?', en: 'Why is Earth special?' },
    match: ['terre', 'terre speciale', 'vie terre', 'eau terre', 'earth', 'earth special', 'life earth', 'water earth'],
    answer: {
      fr: 'La Terre est le seul endroit connu où il y a **de la vie**. C’est aussi la seule planète du Système solaire avec de l’**eau liquide** à sa surface. C’est la troisième planète en partant du Soleil et la cinquième par la taille.',
      en: 'Earth is the only place we know of with **life**. It is also the only planet in the Solar System with **liquid water** on its surface. It is the third planet from the Sun and the fifth largest.',
    },
  },
  {
    id: 'day-night', theme: 'planets', sources: ['earth', 'days'],
    question: { fr: 'Pourquoi y a-t-il le jour et la nuit ?', en: 'Why do we have day and night?' },
    match: ['jour nuit', 'nuit', 'terre tourne', 'day night', 'night', 'earth spin*', 'earth rotat*'],
    answer: {
      fr: 'Parce que la Terre **tourne sur elle-même**, comme une toupie. Quand ton pays est tourné vers le Soleil, il fait jour. Quand il lui tourne le dos, il fait nuit. Un tour complet prend presque 24 heures. Pendant ce temps, la Terre avance aussi autour du Soleil : ce grand voyage dure un an.',
      en: 'Because the Earth **spins**, like a top. When your country faces the Sun, it is daytime. When it faces away, it is night. One full turn takes almost 24 hours. Meanwhile, the Earth also travels around the Sun: that long journey takes one year.',
    },
  },
  {
    id: 'blue-sky', theme: 'planets', sources: ['blueSky'],
    question: { fr: 'Pourquoi le ciel est-il bleu ?', en: 'Why is the sky blue?' },
    match: ['ciel bleu', 'ciel couleur', 'coucher soleil rouge', 'sky blue', 'sky colo*', 'sunset'],
    answer: {
      fr: 'La lumière du Soleil paraît blanche, mais elle contient toutes les couleurs de l’arc-en-ciel. Quand elle traverse l’air, le **bleu est dispersé** dans toutes les directions bien plus que le rouge. On voit donc du bleu partout. Le soir, la lumière traverse plus d’air : le bleu s’éparpille en chemin, et il nous reste du rouge et de l’orange.',
      en: 'Sunlight looks white, but it contains all the colours of the rainbow. As it crosses the air, **blue is scattered** in every direction much more than red. So we see blue everywhere. In the evening, light crosses more air: the blue scatters away along the path, and red and orange are left for us.',
    },
  },
  {
    id: 'seasons', theme: 'planets', sources: ['seasons', 'earth'],
    question: { fr: 'Pourquoi y a-t-il des saisons ?', en: 'Why do we have seasons?' },
    match: ['saison', 'ete hiver', 'season', 'summer winter'],
    answer: {
      fr: 'Parce que la Terre est **penchée**. Pendant qu’elle tourne autour du Soleil, c’est tantôt le nord, tantôt le sud qui penche vers lui. La partie penchée vers le Soleil reçoit plus de lumière : c’est l’été. Au même moment, c’est l’hiver de l’autre côté. Les saisons ne viennent donc pas de la distance au Soleil.',
      en: 'Because the Earth is **tilted**. As it goes around the Sun, sometimes the north leans towards it, and sometimes the south. The part leaning towards the Sun gets more light: it is summer. At the same time, it is winter on the other side. So seasons do not come from the distance to the Sun.',
    },
  },
  {
    id: 'mars', theme: 'planets', sources: ['mars'],
    question: { fr: 'Comment est la planète Mars ?', en: 'What is Mars like?' },
    match: ['mars', 'planete rouge', 'red planet', 'mars comment', 'mars like'],
    answer: {
      fr: 'Mars est un **désert froid et poussiéreux**, avec une atmosphère très fine. Un jour y dure presque comme chez nous : 24,6 heures. Mais une année y dure 687 jours ! On y trouve Olympus Mons, le plus grand volcan du Système solaire. Pour l’instant, seuls des robots s’y sont posés.',
      en: 'Mars is a **cold, dusty desert** with a very thin atmosphere. A day there is almost like ours: 24.6 hours. But a year lasts 687 days! It has Olympus Mons, the largest volcano in the Solar System. So far, only robots have landed there.',
    },
  },
  {
    id: 'mars-red', theme: 'planets', sources: ['mars'],
    question: { fr: 'Pourquoi Mars est-elle rouge ?', en: 'Why is Mars red?' },
    match: ['mars rouge', 'mars couleur', 'planete rouge pourquoi', 'mars red', 'mars colo*'],
    answer: {
      fr: 'Le sol de Mars contient du **fer**. Ce fer a rouillé, comme un vieux clou laissé dehors. La **rouille** donne à la surface sa couleur rouge. C’est pour cela qu’on l’appelle la planète rouge.',
      en: 'The ground of Mars contains **iron**. This iron has rusted, like an old nail left outside. The **rust** gives the surface its red colour. That is why Mars is called the Red Planet.',
    },
  },
  {
    id: 'mars-water', theme: 'planets', sources: ['mars'],
    question: { fr: 'Y a-t-il de l’eau sur Mars ?', en: 'Is there water on Mars?' },
    match: ['eau mars', 'glace mars', 'water mars', 'ice mars'],
    answer: {
      fr: 'Oui, mais surtout sous forme de **glace**, cachée sous le sol près des pôles. L’air de Mars est trop fin pour que l’eau reste longtemps liquide à la surface. Il y a des milliards d’années, la planète était plus chaude et beaucoup plus humide.',
      en: 'Yes, but mostly as **ice**, hidden under the ground near the poles. The air on Mars is too thin for water to stay liquid on the surface for long. Billions of years ago, the planet was warmer and much wetter.',
    },
  },
  {
    id: 'mars-life', theme: 'planets', sources: ['mars', 'perseverance'],
    question: { fr: 'Y a-t-il de la vie sur Mars ?', en: 'Is there life on Mars?' },
    match: ['vie mars', 'martien', 'habit* mars', 'vivre mars', 'life mars', 'martian', 'live mars'],
    answer: {
      fr: 'On n’en a **jamais trouvé**. Les scientifiques ne s’attendent pas à y découvrir des êtres vivants aujourd’hui. Ils cherchent plutôt des traces de vie très ancienne, car Mars était autrefois plus chaude et plus humide. Le robot Perseverance étudie des roches pour cela.',
      en: 'None has **ever been found**. Scientists do not expect to discover living things there today. Instead, they look for signs of very ancient life, because Mars was once warmer and wetter. The Perseverance rover studies rocks for this.',
    },
  },
  {
    id: 'jupiter', theme: 'planets', sources: ['jupiter'],
    question: { fr: 'Quelle est la plus grande planète ?', en: 'Which is the biggest planet?' },
    match: ['grande planete', 'grosse planete', 'jupiter', 'grande tache rouge', 'big* planet', 'larg* planet', 'great red spot'],
    answer: {
      fr: 'C’est **Jupiter**. Elle est 11 fois plus large que la Terre et faite surtout de gaz : elle n’a pas de sol comme le nôtre. Sa Grande Tache rouge est une tempête plus grande que la Terre, observée depuis plus de 300 ans. Jupiter a aussi plus de 100 lunes !',
      en: 'It is **Jupiter**. It is 11 times wider than Earth and made mostly of gas: it has no ground like ours. Its Great Red Spot is a storm bigger than Earth, seen for more than 300 years. Jupiter also has more than 100 moons!',
    },
  },
  {
    id: 'europa', theme: 'planets', sources: ['europa'],
    question: { fr: 'Y a-t-il un océan sur Europe, la lune de Jupiter ?', en: 'Is there an ocean on Europa, Jupiter’s moon?' },
    match: ['europe', 'europe lune', 'europe lune jupiter', 'europe ocean', 'europa', 'europa moon jupiter', 'europa ocean'],
    answer: {
      fr: 'Très probablement, oui : il y aurait un **océan salé** caché sous une épaisse croûte de glace. Il pourrait contenir deux fois plus d’eau que tous les océans de la Terre. La sonde Europa Clipper est en route pour vérifier si la vie pourrait y trouver ce dont elle a besoin.',
      en: 'Very probably, yes: there seems to be a **salty ocean** hidden under a thick shell of ice. It could hold twice as much water as all of Earth’s oceans. The Europa Clipper spacecraft is on its way to check whether it has what life needs.',
    },
  },
  {
    id: 'saturn', theme: 'planets', sources: ['saturn'],
    question: { fr: 'De quoi sont faits les anneaux de Saturne ?', en: 'What are Saturn’s rings made of?' },
    match: ['saturne', 'anneau', 'anneaux', 'planete anneaux', 'planet ring', 'saturne anneaux', 'saturn', 'saturn ring', 'ring'],
    answer: {
      fr: 'Ils sont faits de milliards de **morceaux de glace et de roche**, parfois couverts de poussière. Certains sont minuscules, d’autres sont grands comme une maison. Saturne n’est pas la seule planète à avoir des anneaux, mais les siens sont les plus spectaculaires.',
      en: 'They are made of billions of **chunks of ice and rock**, some of them coated with dust. Some are tiny, others are as big as a house. Saturn is not the only planet with rings, but its rings are the most spectacular.',
    },
  },
  {
    id: 'moon-count', theme: 'planets', sources: ['saturn', 'jupiter'],
    question: { fr: 'Quelle planète a le plus de lunes ?', en: 'Which planet has the most moons?' },
    match: ['combien lune', 'plus lune planete', 'lune saturne', 'lune jupiter', 'combien lune saturne', 'combien lune jupiter', 'many moon', 'most moon', 'moon saturn', 'moon jupiter', 'many moon saturn', 'many moon jupiter', 'titan'],
    answer: {
      fr: 'C’est **Saturne**, avec 274 lunes connues ! Jupiter arrive ensuite, avec 115. La Terre n’en a qu’une, Mars en a deux, et Mercure et Vénus n’en ont aucune. Ces nombres peuvent encore changer, car on découvre parfois de nouvelles petites lunes.',
      en: 'It is **Saturn**, with 274 known moons! Jupiter comes next, with 115. Earth has only one, Mars has two, and Mercury and Venus have none. These numbers may still change, because new small moons are sometimes discovered.',
    },
  },
  {
    id: 'uranus', theme: 'planets', sources: ['uranus'],
    question: { fr: 'Pourquoi Uranus tourne-t-elle couchée ?', en: 'Why does Uranus spin on its side?' },
    match: ['uranus', 'uranus tourne', 'uranus spin'],
    answer: {
      fr: 'Uranus est tellement **penchée** qu’elle semble rouler autour du Soleil comme une balle. Les scientifiques pensent qu’un objet gros comme la Terre l’a peut-être percutée il y a très longtemps. Uranus a aussi 13 anneaux très pâles.',
      en: 'Uranus is so **tilted** that it seems to roll around the Sun like a ball. Scientists think that an object the size of Earth may have crashed into it very long ago. Uranus also has 13 very faint rings.',
    },
  },
  {
    id: 'neptune', theme: 'planets', sources: ['neptune'],
    question: { fr: 'Quelle est la planète la plus éloignée du Soleil ?', en: 'Which planet is farthest from the Sun?' },
    match: ['neptune', 'planete loin', 'planete loin soleil', 'planete eloignee', 'planete eloignee soleil', 'planet far*', 'planet far* sun'],
    answer: {
      fr: 'C’est **Neptune** : elle est environ 30 fois plus loin du Soleil que la Terre. Elle met **165 ans** à en faire le tour ! C’est un monde sombre et froid, avec les vents les plus violents du Système solaire.',
      en: 'It is **Neptune**: it is about 30 times farther from the Sun than Earth. It takes **165 years** to go around it! It is a dark, cold world with the strongest winds in the Solar System.',
    },
  },
  {
    id: 'pluto', theme: 'planets', sources: ['pluto'],
    question: { fr: 'Pourquoi Pluton n’est-elle plus une planète ?', en: 'Why is Pluto no longer a planet?' },
    match: ['pluton', 'pluton planete', 'planete naine', 'pluto', 'pluto planet', 'dwarf planet'],
    answer: {
      fr: 'En 2006, les astronomes ont classé Pluton parmi les **planètes naines**. Elle est ronde et tourne autour du Soleil, mais elle n’a pas fait le ménage sur son chemin : d’autres objets circulent dans la même région. Elle reste un monde passionnant, avec une grande tache claire en forme de cœur !',
      en: 'In 2006, astronomers classed Pluto as a **dwarf planet**. It is round and goes around the Sun, but it has not cleared its path: other objects travel in the same region. It is still a fascinating world, with a big pale patch shaped like a heart!',
    },
  },

  // Moon and eclipses
  {
    id: 'moon-phases', theme: 'moon', sources: ['moonPhases'],
    question: { fr: 'Pourquoi la Lune change-t-elle de forme ?', en: 'Why does the Moon change shape?' },
    match: ['lune change', 'lune forme', 'lune change forme', 'phase', 'phase lune', 'croissant', 'pleine lune', 'nouvelle lune', 'moon shape', 'moon change', 'moon change shape', 'moon phase', 'full moon', 'crescent'],
    answer: {
      fr: 'La Lune ne change pas vraiment de forme ! Le Soleil en éclaire toujours une moitié. Comme elle tourne autour de nous, on voit **plus ou moins de cette moitié éclairée** : un croissant, un quartier ou une pleine lune. Le cycle recommence tous les 29,5 jours environ.',
      en: 'The Moon does not really change shape! The Sun always lights up one half of it. As the Moon goes around us, we see **more or less of that lit half**: a crescent, a quarter or a full moon. The cycle starts again about every 29.5 days.',
    },
  },
  {
    id: 'moon', theme: 'moon', sources: ['moon'],
    question: { fr: 'D’où vient la Lune ?', en: 'Where does the Moon come from?' },
    match: ['lune', 'eau lune', 'water moon', 'lune vient', 'lune form*', 'lune naissance', 'moon', 'moon come from', 'moon form*', 'moon made'],
    answer: {
      fr: 'La Lune s’est probablement formée après un **énorme choc** : un objet de la taille de Mars aurait percuté la jeune Terre, il y a plusieurs milliards d’années. Les débris se seraient ensuite rassemblés. On n’y trouve pas d’air à respirer, mais beaucoup de cratères, et de la glace au fond de certains.',
      en: 'The Moon probably formed after a **giant crash**: an object the size of Mars is thought to have hit the young Earth several billion years ago. The debris then gathered together. There is no air to breathe there, but there are lots of craters, with ice at the bottom of some of them.',
    },
  },
  {
    id: 'moon-side', theme: 'moon', sources: ['moon', 'moonPhases'],
    question: { fr: 'Pourquoi voit-on toujours la même face de la Lune ?', en: 'Why do we always see the same side of the Moon?' },
    match: ['face lune', 'face cachee', 'face lune meme', 'side moon', 'side moon same', 'dark side', 'far side'],
    answer: {
      fr: 'La Lune tourne sur elle-même **exactement pendant le temps** qu’elle met à faire le tour de la Terre : environ 27 jours. Elle nous montre donc toujours le même côté. L’autre côté n’est pas toujours dans le noir : le Soleil l’éclaire aussi !',
      en: 'The Moon spins once in **exactly the same time** as it takes to go around the Earth: about 27 days. So it always shows us the same side. The other side is not always dark: the Sun lights it up too!',
    },
  },
  {
    id: 'moon-distance', theme: 'moon', sources: ['moon'],
    question: { fr: 'À quelle distance est la Lune ?', en: 'How far away is the Moon?' },
    match: ['distance lune', 'lune loin', 'kilometre lune', 'distance moon', 'far moon', 'moon far away', 'moon kilomet*'],
    answer: {
      fr: 'La Lune est en moyenne à **384 400 km**. On pourrait ranger environ 30 planètes grandes comme la Terre entre elle et nous ! Elle s’éloigne tout doucement, d’environ 2 à 3 centimètres par an.',
      en: 'The Moon is **384,400 km** away on average. You could fit about 30 planets the size of Earth between it and us! It is moving away very slowly, by about 2 to 3 centimetres a year.',
    },
  },
  {
    id: 'first-moonwalk', theme: 'moon', sources: ['apollo11'],
    question: { fr: 'Qui a marché le premier sur la Lune ?', en: 'Who was the first person to walk on the Moon?' },
    match: ['march* lune', 'premier lune', 'march* premier lune', 'homme lune', 'armstrong', 'apollo', 'aldrin', 'walk* moon', 'first moon', 'first walk* moon', 'man moon'],
    answer: {
      fr: 'C’est l’Américain **Neil Armstrong**, en juillet 1969, pendant la mission Apollo 11. Buzz Aldrin l’a rejoint peu après, tandis que Michael Collins restait en orbite autour de la Lune. Plus d’un demi-milliard de personnes ont regardé ce moment à la télévision.',
      en: 'It was the American **Neil Armstrong**, in July 1969, during the Apollo 11 mission. Buzz Aldrin joined him soon after, while Michael Collins stayed in orbit around the Moon. More than half a billion people watched the moment on television.',
    },
  },
  {
    id: 'artemis', theme: 'moon', sources: ['artemis3'],
    question: { fr: 'C’est quoi, la mission Artemis III ?', en: 'What is the Artemis III mission?' },
    match: ['artemis', 'artemis mission', 'retour* lune', 'retourner lune', 'back moon', 'return moon'],
    answer: {
      fr: 'Artemis est le programme de la NASA pour retourner sur la Lune. La mission **Artemis III** est prévue en 2027. Les astronautes resteront autour de la Terre pour s’entraîner à s’amarrer aux vaisseaux qui serviront plus tard à se poser sur la Lune. La date peut encore changer.',
      en: 'Artemis is NASA’s programme to go back to the Moon. The **Artemis III** mission is planned for 2027. The astronauts will stay around the Earth to practise docking with the spacecraft that will later be used to land on the Moon. The date may still change.',
    },
  },
  {
    id: 'tides', theme: 'moon', sources: ['tides'],
    question: { fr: 'Pourquoi y a-t-il des marées ?', en: 'Why are there tides?' },
    match: ['maree', 'mer monte', 'lune mer', 'lune ocean', 'tide', 'moon ocean', 'moon sea'],
    answer: {
      fr: 'La **gravité de la Lune** attire l’eau des océans. Elle crée deux bosses : une du côté de la Lune et une du côté opposé. Comme la Terre tourne, la mer monte, puis redescend. Il se passe un peu plus de 12 heures entre deux marées hautes.',
      en: 'The **Moon’s gravity** pulls on the water in the oceans. It creates two bulges: one on the side facing the Moon and one on the opposite side. As the Earth turns, the sea rises, then falls. There are a little over 12 hours between two high tides.',
    },
  },
  {
    id: 'eclipses', theme: 'moon', sources: ['eclipses', 'eclipseSafety'],
    question: { fr: 'C’est quoi, une éclipse ?', en: 'What is an eclipse?' },
    match: ['eclipse', 'eclipse soleil', 'eclipse solaire', 'eclipse lune', 'eclipse sun', 'solar eclipse', 'eclipse moon'],
    answer: {
      fr: 'Lors d’une **éclipse de Soleil**, la Lune passe devant le Soleil et cache sa lumière. Lors d’une **éclipse de Lune**, c’est la Terre qui fait de l’ombre à la Lune. Attention : ne regarde jamais une éclipse de Soleil sans lunettes spéciales et sans adulte. Les lunettes de soleil ne suffisent pas !',
      en: 'In a **solar eclipse**, the Moon passes in front of the Sun and hides its light. In a **lunar eclipse**, the Earth casts its shadow on the Moon. Careful: never look at a solar eclipse without special eclipse glasses and an adult. Sunglasses are not enough!',
    },
  },

  // Asteroids, comets and meteorites
  {
    id: 'asteroids', theme: 'rocks', sources: ['asteroids'],
    question: { fr: 'C’est quoi, un astéroïde ?', en: 'What is an asteroid?' },
    match: ['asteroide', 'ceinture asteroide', 'asteroid', 'asteroid belt'],
    answer: {
      fr: 'Un astéroïde est un **gros caillou** qui tourne autour du Soleil. C’est un reste de la formation du Système solaire, il y a 4,6 milliards d’années. La plupart se trouvent entre Mars et Jupiter, dans la ceinture d’astéroïdes. Vesta, l’un des plus gros, mesure environ 530 km de large.',
      en: 'An asteroid is a **big rock** that goes around the Sun. It is left over from when the Solar System formed, 4.6 billion years ago. Most of them are between Mars and Jupiter, in the asteroid belt. Vesta, one of the biggest, is about 530 km wide.',
    },
  },
  {
    id: 'asteroid-danger', theme: 'rocks', sources: ['impacts', 'planetaryDefense'],
    question: { fr: 'Un astéroïde peut-il tomber sur la Terre ?', en: 'Can an asteroid hit the Earth?' },
    match: ['asteroide terre', 'asteroide tomb* terre', 'asteroide danger*', 'asteroide percut*', 'meteorite danger*', 'fin monde', 'asteroid earth', 'asteroid hit earth', 'asteroid danger*', 'end world'],
    answer: {
      fr: 'Oui, mais les gros chocs sont **très rares** : un astéroïde de plus d’un kilomètre arrive en moyenne une fois toutes les quelques centaines de milliers d’années. Des équipes surveillent le ciel pour repérer les astéroïdes longtemps à l’avance. En 2022, la mission DART a même réussi à en dévier un !',
      en: 'Yes, but big impacts are **very rare**: an asteroid more than a kilometre wide arrives on average once every few hundred thousand years. Teams watch the sky to spot asteroids long in advance. In 2022, the DART mission even managed to nudge one off its path!',
    },
  },
  {
    id: 'dinosaurs', theme: 'rocks', sources: ['asteroids', 'meteors'],
    question: { fr: 'Un astéroïde a-t-il fait disparaître les dinosaures ?', en: 'Did an asteroid wipe out the dinosaurs?' },
    match: ['dinosaure', 'dinosaure asteroide', 'dinosaur', 'dinosaur asteroid'],
    answer: {
      fr: 'C’est l’explication la mieux soutenue. Il y a plus de **65 millions d’années**, un énorme objet venu de l’espace a frappé la Terre, au Mexique actuel. On y a retrouvé un cratère géant, appelé Chicxulub. Ce choc aurait contribué à la disparition d’environ trois quarts des espèces.',
      en: 'That is the best-supported explanation. More than **65 million years ago**, a huge object from space hit the Earth, in what is now Mexico. A giant crater was found there, called Chicxulub. The crash is thought to have helped wipe out about three quarters of all species.',
    },
  },
  {
    id: 'comets', theme: 'rocks', sources: ['comets'],
    question: { fr: 'C’est quoi, une comète ?', en: 'What is a comet?' },
    match: ['comete', 'comete queue', 'comet', 'comet tail'],
    answer: {
      fr: 'Une comète est une sorte de **boule de glace et de poussière**. Quand elle s’approche du Soleil, elle chauffe : du gaz et de la poussière s’en échappent. La lumière et le vent du Soleil les repoussent et forment de longues queues brillantes.',
      en: 'A comet is a kind of **ball of ice and dust**. When it gets close to the Sun, it warms up: gas and dust escape from it. The Sun’s light and wind push them away and form long, bright tails.',
    },
  },
  {
    id: 'meteors', theme: 'rocks', sources: ['meteors'],
    question: { fr: 'C’est quoi, une étoile filante ?', en: 'What is a shooting star?' },
    match: ['etoile filante', 'meteore', 'meteorite', 'pluie etoile', 'perseide', 'shooting star', 'meteor', 'falling star'],
    answer: {
      fr: 'Ce n’est pas une étoile ! C’est un petit morceau de roche ou de poussière qui entre très vite dans notre atmosphère et **brûle** en laissant une trace lumineuse : un **météore**. Si un morceau arrive jusqu’au sol, on l’appelle une **météorite**.',
      en: 'It is not a star! It is a small piece of rock or dust that enters our atmosphere very fast and **burns up**, leaving a streak of light: a **meteor**. If a piece makes it to the ground, it is called a **meteorite**.',
    },
  },

  // Rockets, astronauts and telescopes
  {
    id: 'telescopes', theme: 'exploration', sources: ['telescopes'],
    question: { fr: 'Comment fonctionne un télescope ?', en: 'How does a telescope work?' },
    match: ['telescope', 'telescope fonctionne', 'telescope work'],
    answer: {
      fr: 'Un télescope est comme un **grand seau à lumière**. Son miroir courbe recueille la lumière d’objets lointains et la rassemble en un point, ce qui donne une image plus lumineuse. Plus le miroir est grand, plus il recueille de lumière. Les premiers télescopes utilisaient des lentilles en verre.',
      en: 'A telescope is like a **big bucket for light**. Its curved mirror collects light from faraway objects and brings it together at one point, which gives a brighter image. The bigger the mirror, the more light it collects. The first telescopes used glass lenses.',
    },
  },
  {
    id: 'webb', theme: 'exploration', sources: ['webb'],
    question: { fr: 'À quoi sert le télescope James Webb ?', en: 'What does the James Webb telescope do?' },
    match: ['webb', 'james webb', 'webb telescope', 'jwst'],
    answer: {
      fr: 'Webb observe l’Univers en **infrarouge**, une lumière invisible pour nos yeux. Il peut ainsi étudier des galaxies très lointaines et des étoiles en train de naître. Lancé le 25 décembre 2021, il tourne autour du Soleil, à environ 1,5 million de kilomètres de la Terre. Il était si grand qu’il a voyagé plié dans sa fusée !',
      en: 'Webb observes the Universe in **infrared**, a kind of light our eyes cannot see. This lets it study very distant galaxies and stars being born. Launched on 25 December 2021, it orbits the Sun, about 1.5 million kilometres from Earth. It was so big that it travelled folded up in its rocket!',
    },
  },
  {
    id: 'hubble', theme: 'exploration', sources: ['hubble'],
    question: { fr: 'C’est quoi, le télescope Hubble ?', en: 'What is the Hubble telescope?' },
    match: ['hubble', 'hubble telescope'],
    answer: {
      fr: 'Hubble est un télescope spatial lancé en **avril 1990**. Il tourne autour de la Terre, au-dessus de l’atmosphère, ce qui lui donne une vue très nette. Il a beaucoup changé notre façon de comprendre l’Univers.',
      en: 'Hubble is a space telescope launched in **April 1990**. It orbits the Earth above the atmosphere, which gives it a very clear view. It has greatly changed how we understand the Universe.',
    },
  },
  {
    id: 'station', theme: 'exploration', sources: ['station'],
    question: { fr: 'C’est quoi, la Station spatiale internationale ?', en: 'What is the International Space Station?' },
    match: ['iss', 'station spatiale', 'station spatiale internationale', 'space station', 'international space station'],
    answer: {
      fr: 'L’ISS est un **laboratoire habité** qui tourne autour de la Terre. Elle mesure 109 mètres de long et fait un tour complet en 90 minutes environ. Ses habitants voient donc 16 levers et 16 couchers de soleil par jour ! Ils y font des expériences et du sport, environ deux heures chaque jour.',
      en: 'The ISS is a **laboratory where people live** as it orbits the Earth. It is 109 metres long and goes all the way around in about 90 minutes. So its crew see 16 sunrises and 16 sunsets a day! They do experiments there, and exercise for about two hours every day.',
    },
  },
  {
    id: 'floating', theme: 'exploration', sources: ['microgravity'],
    question: { fr: 'Pourquoi les astronautes flottent-ils ?', en: 'Why do astronauts float?' },
    match: ['flott*', 'astronaute flott*', 'apesanteur', 'impesanteur', 'float*', 'astronaut float*', 'weightless*', 'zero gravity', 'microgravity'],
    answer: {
      fr: 'Ce n’est pas parce qu’il n’y a plus de gravité : à la hauteur de l’ISS, elle est presque aussi forte qu’au sol ! La station **tombe sans arrêt autour de la Terre**, si vite qu’elle ne touche jamais le sol. Les astronautes tombent avec elle, à la même vitesse. Ils ont donc l’impression de flotter.',
      en: 'It is not because there is no gravity: at the height of the ISS, it is almost as strong as on the ground! The station is **always falling around the Earth**, so fast that it never hits the ground. The astronauts fall with it, at the same speed. So they seem to float.',
    },
  },
  {
    id: 'daily-life', theme: 'exploration', sources: ['livingInSpace', 'crewSystems'],
    question: { fr: 'Comment les astronautes mangent-ils et dorment-ils ?', en: 'How do astronauts eat and sleep?' },
    match: ['mang* astronaute', 'dor* astronaute', 'toilette', 'toilette astronaute', 'toilette espace', 'dor* espace', 'mang* espace', 'eat* astronaut', 'sleep* astronaut', 'eat* space', 'sleep* space', 'toilet', 'food space'],
    answer: {
      fr: 'Ils prennent leurs repas ensemble et peuvent réchauffer leurs plats. Pour dormir, ils s’installent dans un **sac de couchage attaché**, sinon ils flotteraient partout ! Aux toilettes, c’est un **courant d’air** qui aspire tout, comme un aspirateur, car rien ne tombe vers le bas.',
      en: 'They have meals together and can warm up their food. To sleep, they get into a **sleeping bag that is tied down**, otherwise they would float around! In the toilet, a **flow of air** pulls everything away, like a vacuum cleaner, because nothing falls down.',
    },
  },
  {
    id: 'spacesuit', theme: 'exploration', sources: ['spacesuit'],
    question: { fr: 'À quoi sert une combinaison spatiale ?', en: 'What is a spacesuit for?' },
    match: ['combinaison', 'scaphandre', 'combinaison spatiale', 'respir* espace', 'spacesuit', 'space suit', 'breathe space'],
    answer: {
      fr: 'C’est comme un **petit vaisseau à porter sur soi**. Elle donne de l’oxygène pour respirer et de l’eau à boire. Elle protège aussi du grand froid, de la forte chaleur et des poussières de l’espace. Sans elle, un astronaute ne pourrait pas sortir dans l’espace.',
      en: 'It is like a **small spacecraft that you wear**. It gives oxygen to breathe and water to drink. It also protects from extreme cold, strong heat and space dust. Without it, an astronaut could not go outside in space.',
    },
  },
  {
    id: 'become-astronaut', theme: 'exploration', sources: ['becomeAstronaut'],
    question: { fr: 'Comment devient-on astronaute ?', en: 'How do you become an astronaut?' },
    match: ['devenir astronaute', 'devient astronaute', 'metier astronaute', 'astronaute', 'become astronaut', 'astronaut', 'astronaut job'],
    answer: {
      fr: 'Il faut de longues études, par exemple en sciences, en ingénierie ou en médecine, puis plusieurs années d’expérience. Des pilotes très expérimentés peuvent aussi être choisis. Il faut être en bonne santé et savoir **travailler en équipe**. Ensuite, il reste environ deux ans d’entraînement de base. Ta curiosité est un très bon début !',
      en: 'You need to study for a long time, for example science, engineering or medicine, and then work for several years. Very experienced pilots can be chosen too. You must be in good health and good at **working in a team**. After that, there are about two years of basic training. Being curious is a very good start!',
    },
  },
  {
    id: 'rockets', theme: 'exploration', sources: ['rocket'],
    question: { fr: 'Comment décolle une fusée ?', en: 'How does a rocket take off?' },
    match: ['fusee', 'fusee decoll*', 'fusee vole', 'rocket', 'rocket take off', 'rocket work', 'rocket fly'],
    answer: {
      fr: 'Le moteur brûle du carburant et fabrique un **gaz très chaud** qu’il éjecte vers le bas. En réaction, la fusée est poussée vers le haut. Tu peux essayer avec un ballon gonflé : lâche-le sans le nouer, l’air sort d’un côté et le ballon part de l’autre !',
      en: 'The engine burns fuel and makes a **very hot gas** that it blasts downwards. In reaction, the rocket is pushed upwards. You can try it with a balloon: blow it up and let go without tying it. The air rushes out one way and the balloon flies the other way!',
    },
  },
  {
    id: 'satellites', theme: 'exploration', sources: ['satellite'],
    question: { fr: 'C’est quoi, un satellite ?', en: 'What is a satellite?' },
    match: ['satellite'],
    answer: {
      fr: 'Un satellite est un objet qui **tourne autour d’un autre**, plus gros. La Lune est un satellite naturel de la Terre. Les humains en ont aussi lancé des milliers : ils servent par exemple à prévoir la météo, à téléphoner, à trouver son chemin ou à observer l’espace.',
      en: 'A satellite is an object that **goes around another**, bigger one. The Moon is a natural satellite of the Earth. People have launched thousands more: they help to forecast the weather, make phone calls, find the way or observe space, for example.',
    },
  },
  {
    id: 'voyager', theme: 'exploration', sources: ['voyager'],
    question: { fr: 'Quelle sonde est allée le plus loin ?', en: 'Which spacecraft has gone the farthest?' },
    match: ['sonde', 'sonde loin', 'voyager', 'vaisseau loin', 'spacecraft far*', 'probe', 'farthest spacecraft'],
    answer: {
      fr: 'C’est **Voyager 1**. En 2012, elle est sortie de la grande bulle créée par le vent du Soleil. Elle est si loin que ses messages, qui voyagent à la vitesse de la lumière, mettent environ un jour à nous parvenir. Elle emporte un disque doré avec des sons et des images de la Terre.',
      en: 'It is **Voyager 1**. In 2012, it left the big bubble created by the wind from the Sun. It is so far away that its messages, which travel at the speed of light, take about a day to reach us. It carries a golden record with sounds and pictures of Earth.',
    },
  },
  {
    id: 'rovers', theme: 'exploration', sources: ['perseverance', 'mars'],
    question: { fr: 'Que font les robots sur Mars ?', en: 'What do robots do on Mars?' },
    match: ['robot', 'robot mars', 'rover', 'rover mars', 'perseverance', 'curiosity'],
    answer: {
      fr: 'Les robots roulants, appelés **rovers**, prennent des photos, étudient les roches et mesurent la météo. Perseverance, arrivé en 2021, cherche des traces de vie microscopique très ancienne. Il garde aussi des morceaux de roche dans des tubes, pour qu’une future mission puisse peut-être les rapporter sur Terre.',
      en: 'The robots on wheels, called **rovers**, take photos, study rocks and measure the weather. Perseverance, which landed in 2021, looks for signs of very ancient microscopic life. It also keeps pieces of rock in tubes, so that a future mission might bring them back to Earth.',
    },
  },
]
