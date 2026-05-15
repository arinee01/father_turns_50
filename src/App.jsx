import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Здесь можно заменить аудио. Файл должен лежать в public/audio.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
const audioSrc = asset('audio/Иван Кучин - Багульник.mp3');

// Здесь можно заменить главное первое фото папы.
const openingPhoto = asset('images/dad-child.png');

// Здесь меняются первые три фото и реплики маленького семейного сюжета.
const storyScenes = [
  {
    image: asset('images/mom-child.png'),
    label: 'Детская фотография папы',
    text: 'Интересно, кто же будет моей женой?',
  },
  {
    image: asset('images/family-1.png'),
    label: 'Детская фотография дочи',
    text: 'Я буду',
  },
  {
    image: asset('images/memory-7.png'),
    label: 'Детская фотография мамы',
    text: 'Нет, я буду!',
  },
];

// Здесь можно заменить детские фото детей и подписи.
const kidsPhotos = [
  { image: asset('images/family-4.png'), caption: 'Первые улыбки' },
  { image: asset('images/kids-3.png'), caption: 'Первые наши кадры' },
  { image: asset('images/kids-1.png'), caption: 'Маленькие моменты' },
  { image: asset('images/daughter-child.png'), caption: 'Детство рядом с тобой' },
  { image: asset('images/family-3.png'), caption: 'Маленькие мы' },
  { image: asset('images/kids-2.png'), caption: 'Детские воспоминания', orientation: 'landscape' },
  { image: asset('images/memory-1.png'), caption: 'Папина радость' },
  { image: asset('images/memory-6.png'), caption: 'Рядом с тобой' },
  { image: asset('images/memory-5.png'), caption: 'Самые родные дни' },
  { image: asset('images/memory-2.png'), caption: 'Тёплые моменты', orientation: 'landscape' },
];

// Здесь можно редактировать карточки с маленькими "спасибо".
const thanksItems = [
  {
    text: 'Спасибо, что покупал киндер-сюрпризы по несколько штук, потому что нам никак не могла попасться Флора.',
    icon: '✦',
  },
  {
    text: 'Спасибо, что смотрел со мной «АйКарли», когда мама начала работать в ночь.',
    icon: '♡',
  },
  {
    text: 'Спасибо, что забирал меня с хип-хопа и спрашивал, как там дела. А потом мы заходили в «Уголок» и покупали шоколадки. Это был свет в конце туннеля.',
    icon: '•',
  },
  {
    text: 'Спасибо, что прошёл последний уровень в «Барби и Волшебство Пегаса». Без тебя бы я не справилась.',
    icon: '✧',
  },
  {
    text: 'Спасибо, что купил и принёс мёд с орешками, когда я заболела в Испании.',
    icon: '♡',
  },
  {
    text: 'Спасибо, что научил меня раскрашивать круговыми движениями, а не «вверх-вниз». Я вспоминаю это каждый раз, когда рисую.',
    icon: '✦',
  },
  {
    text: 'Спасибо, что ездил со мной по всем вузам, пока меня не взяли.',
    icon: '•',
  },
  {
    text: 'Спасибо за то, что показал мне мир. Путешествия из моего детства — это навсегда самые яркие воспоминания в моей жизни.',
    icon: '✧',
  },
  {
    text: 'Спасибо, что покупал мне подарки даже на Старый Новый год.',
    icon: '♡',
  },
  {
    text: 'Спасибо, что всегда привозил подарки с Кубы.',
    icon: '✦',
  },
  {
    text: 'Самое грустное воспоминание с тобой — это когда ты разбил часы рано утром. И весь день в школе я думала о том, что ты всё делаешь для других, а у тебя самого почти ничего не было. И вот они разбились.',
    tone: 'quiet',
  },
  {
    text: 'Я знаю, что это ты был Дедом Морозом на утреннике, когда я ходила в «Апельсин». Хотя бабушка говорила, что это не ты.',
    tone: 'smile',
    icon: '♡',
  },
];

function FadeIn({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AudioButton() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function toggleAudio() {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <audio ref={audioRef} src={audioSrc} loop preload="none" />
      <button className="audio-button" onClick={toggleAudio} type="button">
        <span className="audio-dot">{isPlaying ? 'Ⅱ' : '♪'}</span>
        <span>{isPlaying ? 'Музыка играет' : 'Включи, чтобы было атмосфернее'}</span>
      </button>
    </div>
  );
}

function OpeningHero() {
  function startStory() {
    document.getElementById('main-story')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className="opening-hero">
      <motion.img
        src={openingPhoto}
        alt="Папа"
        className="opening-photo"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.18 }}
        transition={{ opacity: { duration: 1.2 }, scale: { duration: 18, ease: 'easeOut' } }}
      />
      <div className="opening-shade" />

      <motion.div
        className="opening-content"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="opening-line">
          Папа, сегодня весь этот день про тебя
        </p>
        <p className="opening-subline">
          Про твою доброту, заботу и любовь, которую мы чувствуем каждый день
        </p>
      </motion.div>

      <motion.button
        className="start-button"
        onClick={startStory}
        type="button"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
      >
        Нажми, чтобы начать
      </motion.button>
    </section>
  );
}

function IntroHero() {
  return (
    <section id="main-story" className="relative flex min-h-svh items-center overflow-hidden px-5 py-10">
      <motion.div
        className="pastel-haze"
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.1 }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        <FadeIn>
          <p className="mb-5 text-sm uppercase tracking-[0.28em] text-rose">50 лет любви</p>
          <h1 className="font-serif text-5xl leading-[0.95] text-ink">
            Папа, тебе сегодня 50
          </h1>
        </FadeIn>

        <FadeIn delay={0.16}>
          <p className="mt-6 text-lg leading-8 text-ink/75">
            Это история о любви, семье и жизни, которую ты создал.
          </p>
        </FadeIn>

        <FadeIn className="mt-9" delay={0.3}>
          <AudioButton />
        </FadeIn>

        <motion.div
          className="absolute bottom-2 flex translate-y-[38svh] flex-col items-center gap-2 text-sm text-ink/55"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span>Листай вниз</span>
          <span className="h-8 w-px bg-ink/25" />
        </motion.div>
      </div>
    </section>
  );
}

function StoryScene({ scene, index }) {
  return (
    <section className="story-section">
      <FadeIn className="w-full">
        <div className="relative mx-auto w-full max-w-md">
          <div className="photo-frame h-[68svh]">
            <img src={scene.image} alt={scene.label} className="h-full w-full object-cover" />
          </div>
          <motion.div
            className="speech-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.7, delay: 0.22 }}
          >
            <span className="text-xs text-rose/80">глава {index + 1}</span>
            <p>{scene.text}</p>
          </motion.div>
        </div>
      </FadeIn>
    </section>
  );
}

function ThenAndNowTransition() {
  return (
    <section className="then-now-section" aria-label="Переход в воспоминания">
      <motion.div
        className="then-now-panel"
        initial={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={asset('images/family-2.png')}
          alt="Взрослый папа"
          className="then-now-photo"
          initial={{ scale: 1.06, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <div className="then-now-fade" />
        <motion.p
          className="then-now-text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          Сейчас ты такой…
        </motion.p>
      </motion.div>

      <motion.div
        className="then-now-panel then-now-child"
        initial={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={asset('images/memory-4.png')}
          alt="Детская фотография папы"
          className="then-now-photo"
          initial={{ scale: 1.12, opacity: 0 }}
          whileInView={{ scale: 1.02, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <div className="then-now-fade" />
        <motion.p
          className="then-now-text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: 0.42 }}
        >
          …но когда-то ты был таким
        </motion.p>
      </motion.div>
    </section>
  );
}

function Polaroid({ item, index }) {
  return (
    <FadeIn delay={(index % 3) * 0.1}>
      <article className={`polaroid ${index % 2 ? 'rotate-2' : '-rotate-2'}`}>
        <img
          src={item.image}
          alt={item.caption}
          className={`w-full object-cover ${
            item.orientation === 'landscape' ? 'aspect-[5/3]' : 'aspect-[4/5]'
          }`}
        />
      </article>
    </FadeIn>
  );
}

function ThanksCard({ item, index }) {
  const rotations = ['-rotate-1', 'rotate-1', 'rotate-0', '-rotate-2', 'rotate-2'];

  return (
    <FadeIn delay={(index % 2) * 0.08}>
      <article className={`thanks-card ${item.tone ? `thanks-card-${item.tone}` : ''} ${rotations[index % rotations.length]}`}>
        <div className="thanks-pin">{item.icon || ' '}</div>
        <p>{item.text}</p>
      </article>
    </FadeIn>
  );
}

function ThanksSection() {
  return (
    <section className="thanks-section">
      <FadeIn className="mx-auto max-w-md px-5 text-center">
        <p className="text-sm uppercase tracking-[0.24em] text-rose">маленькие воспоминания</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink">
          Много маленьких “спасибо”
        </h2>
        <p className="mt-5 text-base leading-7 text-ink/68">
          За моменты, которые могли казаться обычными, но остались внутри на всю жизнь.
        </p>
      </FadeIn>

      <div className="mx-auto mt-10 grid max-w-md grid-cols-1 gap-5 px-5 min-[430px]:grid-cols-2">
        {thanksItems.map((item, index) => (
          <ThanksCard key={item.text} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-cream text-ink">
      <OpeningHero />
      <IntroHero />

      <div className="soft-divider" />

      <ThenAndNowTransition />

      {storyScenes.map((scene, index) => (
        <StoryScene key={scene.text} scene={scene} index={index} />
      ))}

      <section className="px-5 py-20">
        <FadeIn className="mx-auto max-w-md text-center">
          <p className="font-serif text-4xl leading-tight text-ink">
            А потом началась самая настоящая история семьи…
          </p>
          <p className="mt-5 text-base leading-7 text-ink/68">
            В этой истории появились мы. Маленькие, смешные, любимые. И рядом
            всегда был ты.
          </p>
        </FadeIn>

        <div className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-7 px-3">
          {kidsPhotos.map((item, index) => (
            <Polaroid key={item.image} item={item} index={index} />
          ))}
        </div>
      </section>

      <ThanksSection />

      <section className="flex min-h-svh items-center px-5 py-20">
        <FadeIn className="mx-auto w-full max-w-md text-center">
          <h2 className="font-serif text-6xl leading-none text-ink">
            Спасибо тебе за всё
          </h2>
          <p className="mt-10 font-serif text-3xl text-ink/80">
            С любовью, твоя семья
          </p>
        </FadeIn>
      </section>
    </main>
  );
}
