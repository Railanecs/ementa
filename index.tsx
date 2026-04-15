import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/if.webp')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Estágio Profissional Supervisionado </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Sobre o Estágio</ThemedText>
        <ThemedText>
           <ThemedText type="defaultSemiBold">  O Estágio Profissional Supervisionado, conforme a Lei Nº 11.788/2008, 
é considerado uma atividade educativa, desenvolvida no ambiente de trabalho 
com o intuito de preparar os educandos do ensino regular em instituições de 
Educação Superior, de Educação Profissional, de Ensino Médio, da Educação 
Especial e dos anos finais do Ensino Fundamental, na modalidade profissional 
da Educação de Jovens e Adultos, para o trabalho produtivo.
  De acordo com o parecer CNE/CEB Nº 11/2013, o Estágio Profissional 
Supervisionado previsto na formação do aluno é uma estratégia de integração 
teórico-prática, representando uma grande oportunidade para consolidar e 
aprimorar conhecimentos adquiridos durante o desenvolvimento da formação 
dos alunos e possibilitando-os atuarem diretamente no ambiente profissional 
por meio da demonstração de suas competências laborais. 
  Os procedimentos de Estágio Profissional Supervisionado são 
regulamentados pela Resolução Nº. 96 - CONSUP/IFAM, de 30 de dezembro 
de 2015, criada para sistematizar o processo de realização do Estágio 
Profissional Supervisionado do Instituto Federal de Educação, Ciência e 
Tecnologia do Amazonas, em consonância com as legislações pertinentes. O 
Setor de Estágio e Egresso ligado a Coordenação de Extensão do Campus 
Manaus Centro fica responsável pela identificação das oportunidades de 
estágio, da facilitação e ajuste das condições de estágio oferecido, do 
encaminhamento dos estudantes, da preparação da documentação legal e da 
formalização de convênios entre as concedentes de estágio e a Instituição de 
Ensino visando a integração entre as partes e o estudante. A identificação de 
locais de estágio e a sua supervisão deverá ser realizada em conjunto com as 
Coordenações de Eixo Tecnológico e com os Professores Orientadores de 
Estágio.
      Tendo em vista a legislação vigente, o Estágio Profissional 
Supervisionado é obrigatório com carga horária curricular de 300 horas (25% 
sob o total da carga horária mínima da Formação Profissional estipulada) e 
ocorrerá a partir do 2º módulo do Curso, onde os alunos deverão estar 
regularmente matriculados em curso compatível com à área e modalidade do 
estágio. Na impossibilidade de realização do Estágio Profissional 
Supervisionado, o discente poderá, alternativamente e mesmo após a 
conclusão das disciplinas regulares, desde que o discente encontre-se dentro 
do tempo de integralização total do curso, desenvolver um Projeto de 
Conclusão de Curso Técnico (PCCT) na sua área de formação e apresentá-lo 
em forma de relatório científico. 
  Ao cumprir a carga horária do Estágio Profissional Supervisionado 
Obrigatório o aluno deverá elaborar um Relatório Final de acordo com as 
normas estabelecidas pela instituição de ensino, reunindo elementos que 
comprovem o aproveitamento e a capacidade técnica durante o período da 
prática profissional supervisionada. O discente/estagiário será aprovado 
mediante parecer emitido pelo professor supervisor. 
  Segundo a Resolução Nº 96 – IFAM/CONSUP: “As Atividades de 
Extensão, Monitoria, Iniciação Científica e Práticas Profissionais Aplicadas na 
Educação Profissional Técnica de Nível Médio e na Educação Superior, 
desenvolvidas pelo discente, correlatas com a área de formação do discente, 
realizadas no âmbito do IFAM, poderão ser aproveitadas como Estágio, desde 
que, devidamente, acompanhadas e avaliadas, utilizando-se dos mesmos 
procedimentos e critérios para validação do Estágio Profissional 
Supervisionado, inclusive no cumprimento da carga horária obrigatória”. 
Portanto, o discente que cumprir esses pré-requisitos deverá manifestar o 
interesse em aproveitar tal atividade como Estágio Profissional Supervisionado, 
ficando proibido, se for o caso, de aproveitá-la como horas para atividades 
complementares. Além disso, estará submetidos aos mesmos procedimentos 
avaliativos do Estágio Profissional Supervisionado, incluindo a redação e 
defesa de um relatório final. 
  Todo assunto relacionado ao Estágio Profissional Supervisionado, 
relatados ou não nesse plano de curso, deverão estar de acordo com a Lei Nº 
11.788/2008, as Resoluções Nº 94 e 96 CONSUP/IFAM ou as legislações que 
venham substituí-las. As solicitações para realizar estágio ou projeto que 
estiverem fora dos prazos e condições estabelecidas neste Projeto Pedagógico 
de Curso serão deliberadas pela Diretoria de Relações Empresariais e
Comunitárias-DIREC com base nas Legislações de Estágio citadas acima com 
anuência da Direção de Ensino do Campus Manaus Centro. 
  </ThemedText>
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: '',
            })}
          </ThemedText>{' '}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle"></ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {``}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle"></ThemedText>
        <ThemedText>
          {``}
          <ThemedText type="defaultSemiBold"></ThemedText>{' '}
          <ThemedText type="defaultSemiBold"></ThemedText>{' '}
          <ThemedText type="defaultSemiBold"></ThemedText>{' '}
          <ThemedText type="defaultSemiBold"></ThemedText>
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 300,
    width: 1000,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
