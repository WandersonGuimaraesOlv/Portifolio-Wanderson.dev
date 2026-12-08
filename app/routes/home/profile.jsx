import profileImgLarge from '~/assets/profile-large.jpg';
import profileImgPlaceholder from '~/assets/profile-placeholder.jpg';
import profileImg from '~/assets/profile.jpg';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import { media } from '~/utils/style';
import katakana from './katakana.svg';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Olá" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Sou o Wanderson, analista de operações de TI com vasta experiência em gestão de chamados,
      redes, servidores e automações inteligentes. Atualmente atuo na liderança técnica da
      infraestrutura de TI na <Link href="https://www.videplast.com.br">Videplast</Link>.
      Meu trabalho envolve otimizar processos operacionais através de automações com Python e n8n,
      e gerenciar indicadores de desempenho e custos. Se quiser conhecer mais sobre as ferramentas
      que utilizo, confira minha <Link href="/uses">página de tecnologias</Link>.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Pela CricasTech, desenvolvo sistemas sob medida para negócios de verdade: os projetos
      acima estão no ar e sendo usados. Também monto planilhas de gestão para quem ainda não
      precisa de um sistema. E toco meus próprios projetos em Rio Verde, o Aluga RV e o
      Repara RV. Menos trabalho manual. Mais tecnologia trabalhando para você.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Fale comigo pelo WhatsApp, apresente sua rotina e seus desafios. Juntos podemos identificar oportunidades para automatizar processos, aplicar Inteligência Artificial e desenvolver soluções simples, práticas e eficientes para o seu dia a dia. 🚀
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                Enviar mensagem
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  Sobre mim
                </div>
              </div>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImgPlaceholder}
                  srcSet={`${profileImg} 480w, ${profileImgLarge} 960w`}
                  width={960}
                  height={1280}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Foto de perfil de Wanderson Guimarães"
                />
                <svg className={styles.svg} data-visible={visible} viewBox="0 0 136 766">
                  <use href={`${katakana}#katakana-profile`} />
                </svg>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
