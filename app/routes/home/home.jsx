import alugaLarge from '~/assets/projetos/aluga-large.jpg';
import alugaPlaceholder from '~/assets/projetos/aluga-placeholder.jpg';
import aluga from '~/assets/projetos/aluga.jpg';
import garagemLarge from '~/assets/projetos/garagem-large.jpg';
import garagemPlaceholder from '~/assets/projetos/garagem-placeholder.jpg';
import garagem from '~/assets/projetos/garagem.jpg';
import gestaoLarge from '~/assets/projetos/gestao-large.jpg';
import gestaoPlaceholder from '~/assets/projetos/gestao-placeholder.jpg';
import gestao from '~/assets/projetos/gestao.jpg';
import instareplayLarge from '~/assets/projetos/instareplay-large.jpg';
import instareplayPlaceholder from '~/assets/projetos/instareplay-placeholder.jpg';
import instareplay from '~/assets/projetos/instareplay.jpg';
import relataLarge from '~/assets/projetos/relata-large.jpg';
import relataPlaceholder from '~/assets/projetos/relata-placeholder.jpg';
import relata from '~/assets/projetos/relata.jpg';
import reparaHomeLarge from '~/assets/projetos/repara-home-large.jpg';
import reparaHomePlaceholder from '~/assets/projetos/repara-home-placeholder.jpg';
import reparaHome from '~/assets/projetos/repara-home.jpg';
import reparaTecnicoLarge from '~/assets/projetos/repara-tecnico-large.jpg';
import reparaTecnicoPlaceholder from '~/assets/projetos/repara-tecnico-placeholder.jpg';
import reparaTecnico from '~/assets/projetos/repara-tecnico.jpg';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { createRef, useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Resolvendo problemas através da tecnologia',
    description: `Portfólio de ${config.name}: sistemas sob medida para negócios de verdade. Apps, gestão de aluguéis, lojas de veículos, RH com IA e replays esportivos.`,
  });
};

const laptop = (alt, src, large, placeholder) => ({
  type: 'laptop',
  alt,
  textures: [{ srcSet: `${src} 1280w, ${large} 1920w`, placeholder }],
});

// Os sistemas, na ordem em que aparecem: primeiro os feitos para clientes, por último os
// projetos próprios do dono (Aluga RV e Repara RV). Cada botão abre o sistema no ar.
const PROJETOS = [
  {
    id: 'gestao',
    title: 'CricasTech Aluguel',
    label: 'Sistema para clientes',
    description:
      'Gestão de kitnets, flats e salas comerciais: contratos, cobranças e atrasos, conta de luz de cada unidade, manutenção e o dinheiro do mês, no celular ou no computador. Em uso por uma empresa de aluguel em Goiânia.',
    buttonText: 'Testar grátis',
    buttonLink: 'https://gestao.cricas.com.br/conheca',
    model: laptop('Página do sistema CricasTech Aluguel', gestao, gestaoLarge, gestaoPlaceholder),
  },
  {
    id: 'instareplay',
    title: 'InstaReplay',
    label: 'Sistema para clientes',
    description:
      'Replays para arenas esportivas: os lances ficam gravados em vídeo e o jogador encontra, assiste e compartilha os melhores momentos da partida pelo celular.',
    buttonText: 'Ver o sistema',
    buttonLink: 'https://instareplay.com.br',
    model: laptop('Página do InstaReplay', instareplay, instareplayLarge, instareplayPlaceholder),
  },
  {
    id: 'garagem',
    title: 'CricasTech Garagem',
    label: 'Sistema para clientes',
    description:
      'Sistema para garagens e lojas de seminovos: estoque, tabela FIPE, gastos de cada carro, consignados, IPVA e quanto cada veículo do pátio está dando de lucro.',
    buttonText: 'Testar grátis',
    buttonLink: 'https://garagem.cricas.com.br/conheca',
    model: laptop('Página do sistema CricasTech Garagem', garagem, garagemLarge, garagemPlaceholder),
  },
  {
    id: 'relata',
    title: 'Relata: entrevistas com IA',
    label: 'Sistema para clientes',
    description:
      'O RH grava a entrevista presencial e a IA transcreve e monta o resumo do candidato, com o trecho da fala que comprova cada ponto. Avisa pergunta proibida por lei e segue a LGPD. A decisão continua com o RH.',
    buttonText: 'Testar grátis',
    buttonLink: 'https://relata.cricas.com.br',
    model: laptop('Página do Relata, entrevistas com IA', relata, relataLarge, relataPlaceholder),
  },
  {
    id: 'aluga-rv',
    title: 'Aluga RV',
    label: 'Projeto próprio',
    description:
      'Projeto meu, que eu mesmo toco em Rio Verde. Vitrine de imóveis para alugar em Rio Verde: mapa interativo, filtro por bairro, tipo de imóvel e quanto a pessoa pode pagar por mês, com anúncios de corretores e proprietários.',
    buttonText: 'Ver o site',
    buttonLink: 'https://alugarv.com.br',
    model: laptop('Página inicial do Aluga RV', aluga, alugaLarge, alugaPlaceholder),
  },
  {
    id: 'repara-rv',
    title: 'Repara RV',
    label: 'Projeto próprio',
    description:
      'Projeto meu, que eu mesmo toco em Rio Verde. App que conecta moradores de Rio Verde a técnicos de reparo: o cliente pede pelo celular, o técnico mais perto aceita e o cliente acompanha a chegada no mapa. Chat, pagamento por Pix e painel completo da operação.',
    buttonText: 'Ver o app',
    buttonLink: 'https://repararv.com',
    model: {
      type: 'phone',
      alt: 'Telas do app Repara RV no celular',
      textures: [
        { srcSet: `${reparaHome} 375w, ${reparaHomeLarge} 750w`, placeholder: reparaHomePlaceholder },
        {
          srcSet: `${reparaTecnico} 375w, ${reparaTecnicoLarge} 750w`,
          placeholder: reparaTecnicoPlaceholder,
        },
      ],
    },
  },
];

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectRefs = useRef(PROJETOS.map(() => createRef()));
  const details = useRef();

  useEffect(() => {
    const sections = [intro, ...projectRefs.current, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      {PROJETOS.map((projeto, i) => {
        const ref = projectRefs.current[i];
        return (
          <ProjectSummary
            key={projeto.id}
            id={`project-${i + 1}`}
            alternate={i % 2 === 1}
            sectionRef={ref}
            visible={visibleSections.includes(ref.current)}
            index={i + 1}
            label={projeto.label}
            title={projeto.title}
            description={projeto.description}
            buttonText={projeto.buttonText}
            buttonLink={projeto.buttonLink}
            model={projeto.model}
          />
        );
      })}
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
