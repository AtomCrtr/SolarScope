import type { SpaceIconName } from '@/components/ui/SpaceIcon'
import type { SiteLocale } from '@/lib/i18n/paths'
import type { SolarBotSourceId } from '@/lib/content/solarbot-sources'

type Localized = Record<SiteLocale, string>

export type SolarBotStory = {
  id: string
  icon: SpaceIconName
  kind: 'true' | 'invented'
  title: Localized
  text: Localized
  /** What is real in the story, so that a child never takes fiction for a fact. */
  truth: Localized
  sources: SolarBotSourceId[]
}

export const SOLARBOT_STORIES: SolarBotStory[] = [
  {
    id: 'first-step', icon: 'rocket', kind: 'true', sources: ['apollo11'],
    title: { fr: 'Premier pas sur la Lune', en: 'First step on the Moon' },
    text: {
      fr: 'Juillet 1969. Le module Eagle descend vers la Lune avec Neil Armstrong et Buzz Aldrin à bord. Au-dessus d’eux, Michael Collins continue de tourner dans le vaisseau Columbia.\n\nSoudain, une alarme sonne. Puis une autre ! Par le hublot, Armstrong aperçoit de gros rochers à l’endroit prévu. Il prend les commandes et cherche un terrain plus plat. Le carburant baisse : il n’en reste que pour 30 secondes…\n\nEnfin, l’Eagle se pose tout doucement. « L’Eagle a atterri », annonce Armstrong. Sur Terre, c’est une explosion de joie.\n\nQuelques heures plus tard, il descend l’échelle et pose le pied sur le sol gris. « C’est un petit pas pour un homme, un bond de géant pour l’humanité. » Buzz Aldrin le rejoint bientôt et contemple ce paysage silencieux.',
      en: 'July 1969. The Eagle module is heading down to the Moon with Neil Armstrong and Buzz Aldrin on board. Above them, Michael Collins keeps circling in the Columbia spacecraft.\n\nSuddenly, an alarm sounds. Then another! Through the window, Armstrong sees big boulders at the planned landing spot. He takes the controls and looks for flatter ground. The fuel is running low: only 30 seconds left…\n\nAt last, the Eagle touches down gently. “The Eagle has landed,” Armstrong announces. On Earth, everyone bursts with joy.\n\nA few hours later, he climbs down the ladder and puts his foot on the grey ground. “That’s one small step for a man, one giant leap for mankind.” Buzz Aldrin soon joins him and gazes at the silent landscape.',
    },
    truth: {
      fr: 'Tout est vrai : les alarmes, les rochers, les 30 secondes de carburant et les paroles d’Armstrong.',
      en: 'It is all true: the alarms, the boulders, the 30 seconds of fuel and Armstrong’s words.',
    },
  },
  {
    id: 'black-hole', icon: 'target', kind: 'invented', sources: ['blackHoleTrip', 'blackHoles'],
    title: { fr: 'Voyage vers un trou noir', en: 'Journey to a black hole' },
    text: {
      fr: 'À bord du vaisseau Luciole, la capitaine Naïa regarde droit devant elle. Il n’y a rien à voir… ou plutôt si : un rond parfaitement noir, entouré d’un anneau de gaz brillant.\n\n— Un trou noir géant, murmure Tom, le mécanicien. On dirait que la lumière se plie autour de lui !\n\nLe Luciole en fait le tour, à bonne distance de la limite interdite : l’horizon. Au-delà, plus rien ne peut revenir, pas même un rayon de lumière. Naïa vérifie sa trajectoire trois fois, puis met les moteurs à fond pour repartir.\n\nQuand ils retrouvent le vaisseau de leurs amis, une surprise les attend. Leurs montres ne sont plus d’accord ! Près du trou noir, le temps a passé plus lentement pour eux.\n\n— Alors, nous sommes un tout petit peu plus jeunes que prévu ! dit Tom en riant.',
      en: 'On board the spaceship Firefly, Captain Naïa looks straight ahead. There is nothing to see… or rather, there is: a perfectly black circle, with a ring of glowing gas around it.\n\n“A giant black hole,” whispers Tom, the mechanic. “It looks as if light is bending around it!”\n\nThe Firefly circles it, keeping well away from the forbidden line: the event horizon. Beyond it, nothing can come back, not even a ray of light. Naïa checks the course three times, then fires the engines at full power to leave.\n\nWhen they meet their friends’ ship again, a surprise is waiting. Their watches no longer agree! Close to the black hole, time went by more slowly for them.\n\n“So we are a tiny bit younger than planned!” laughs Tom.',
    },
    truth: {
      fr: 'Le voyage est inventé : personne n’est allé près d’un trou noir. Mais la gravité y courbe vraiment la lumière, et le temps y passe vraiment plus lentement.',
      en: 'The journey is made up: nobody has ever been near a black hole. But gravity really does bend light there, and time really does go by more slowly.',
    },
  },
  {
    id: 'mars', icon: 'mars', kind: 'invented', sources: ['perseverance', 'mars'],
    title: { fr: 'Découverte sur Mars', en: 'Discovery on Mars' },
    text: {
      fr: 'Pixel, le petit rover, roule depuis des mois dans la poussière rouge. Ce matin, le Soleil se lève, tout petit et tout pâle. Pixel recharge ses batteries, puis repart. Cric, crac, font ses roues.\n\nAu fond d’un ancien lac, une pierre attire sa caméra. Elle est couverte de taches claires, comme un léopard ! Pixel s’approche, prend douze photos et gratte un peu la surface.\n\nIl envoie ses images vers la Terre. Il faut attendre plusieurs minutes, car Mars est très loin. Là-bas, toute une équipe retient son souffle.\n\n— Est-ce une trace de vie ? demande quelqu’un.\n— On ne sait pas encore, répond la cheffe. Il faut d’autres preuves.\n\nPixel range un morceau de la pierre dans un tube, bien fermé. Un jour, peut-être, quelqu’un viendra le chercher.',
      en: 'Pixel, the little rover, has been rolling through red dust for months. This morning, the Sun comes up, very small and very pale. Pixel charges its batteries, then sets off again. Crunch, crunch, go its wheels.\n\nAt the bottom of an ancient lake, a stone catches its camera’s eye. It is covered in pale spots, like a leopard! Pixel moves closer, takes twelve photos and scratches the surface a little.\n\nIt sends its pictures to Earth. That takes several minutes, because Mars is very far away. There, a whole team holds its breath.\n\n“Is it a sign of life?” someone asks.\n“We do not know yet,” says the team leader. “We need more evidence.”\n\nPixel stores a piece of the stone in a tube, tightly closed. One day, perhaps, someone will come and fetch it.',
    },
    truth: {
      fr: 'Pixel est inventé, mais il ressemble au vrai rover Perseverance, qui range des morceaux de roche dans des tubes. Aucune vie n’a été trouvée sur Mars.',
      en: 'Pixel is made up, but it is a lot like the real Perseverance rover, which stores pieces of rock in tubes. No life has been found on Mars.',
    },
  },
  {
    id: 'aliens', icon: 'sparkle', kind: 'invented', sources: ['lifeSearch'],
    title: { fr: 'Rencontre extraterrestre', en: 'Meeting aliens' },
    text: {
      fr: 'Bip… bip-bip… bip. Dans la salle du grand radiotélescope, Inès lève la tête. Le signal vient d’une planète lointaine, et il compte : deux, trois, cinq, sept, onze…\n\n— Des nombres premiers ! s’écrie-t-elle. Une étoile ne sait pas compter comme ça !\n\nToute la nuit, l’équipe vérifie. Et si c’était un satellite ? Une panne ? Une blague ? Non : partout sur Terre, d’autres télescopes entendent la même chose.\n\nAlors les pays préparent une réponse ensemble. On y met des nombres, un dessin de la Terre et une petite musique. Il faudra des années pour que le message arrive.\n\nBeaucoup plus tard, Inès est devenue grand-mère. Un soir, le télescope se remet à chanter. C’est la même petite musique… avec trois nouvelles notes à la fin.',
      en: 'Beep… beep-beep… beep. In the control room of the big radio telescope, Inès looks up. The signal is coming from a distant planet, and it is counting: two, three, five, seven, eleven…\n\n“Prime numbers!” she cries. “A star cannot count like that!”\n\nAll night long, the team checks. What if it is a satellite? A fault? A joke? No: all over the Earth, other telescopes hear the same thing.\n\nSo the countries prepare an answer together. They put in some numbers, a drawing of the Earth and a little tune. It will take years for the message to arrive.\n\nMuch later, Inès has become a grandmother. One evening, the telescope starts to sing again. It is the same little tune… with three new notes at the end.',
    },
    truth: {
      fr: 'Cette histoire est entièrement inventée. Pour l’instant, aucune preuve de vie n’a été trouvée ailleurs que sur Terre, mais des scientifiques cherchent vraiment.',
      en: 'This story is completely made up. So far, no evidence of life has been found anywhere other than on Earth, but scientists really are looking.',
    },
  },
  {
    id: 'europa', icon: 'drop', kind: 'invented', sources: ['europa'],
    title: { fr: 'Mission sur Europe', en: 'Mission to Europa' },
    text: {
      fr: 'Le vaisseau s’est posé sur un désert de glace. Dans le ciel noir, Jupiter est gigantesque. Bienvenue sur Europe, l’une de ses lunes !\n\nLe robot Narval commence à faire fondre la glace. Un kilomètre. Cinq kilomètres. Dix… Le tunnel paraît sans fin. Puis, tout à coup, plouf ! Narval plonge dans une eau noire que personne n’a jamais vue.\n\nIl allume ses lampes et descend lentement. Ses capteurs goûtent l’eau : elle est salée. Tout au fond, le sol semble cracher une eau plus chaude, comme certaines cheminées sous-marines de la Terre.\n\nQuelque chose brille dans le noir. Une bulle ? Un reflet ? Narval prend une photo floue et l’envoie vers la surface.\n\nSur Terre, les scientifiques sourient. « Il faudra y retourner », disent-ils.',
      en: 'The spacecraft has landed on a desert of ice. In the black sky, Jupiter is gigantic. Welcome to Europa, one of its moons!\n\nThe robot Narwhal starts to melt the ice. One kilometre. Five kilometres. Ten… The tunnel seems endless. Then, all of a sudden, splash! Narwhal dives into black water that nobody has ever seen.\n\nIt switches on its lamps and sinks slowly. Its sensors taste the water: it is salty. At the very bottom, the ground seems to blow out warmer water, like some undersea chimneys on Earth.\n\nSomething glints in the dark. A bubble? A reflection? Narwhal takes a blurry photo and sends it up to the surface.\n\nOn Earth, the scientists smile. “We will have to go back,” they say.',
    },
    truth: {
      fr: 'Aucun robot ne s’est encore posé sur Europe. Mais les scientifiques pensent vraiment qu’un océan salé se cache sous sa glace. La sonde Europa Clipper va l’étudier de près.',
      en: 'No robot has landed on Europa yet. But scientists really do think that a salty ocean is hidden under its ice. The Europa Clipper spacecraft will study it up close.',
    },
  },
]
