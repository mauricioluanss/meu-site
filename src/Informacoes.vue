<template>
  <v-container class="information">
    <v-tabs
      v-model="tab"
      class="information-tabs"
      color="#527367"
      align-tabs="center"
      height="40"
    >
      <v-tab class="information-tab" value="one">Sobre mim</v-tab>
      <v-tab class="information-tab" value="two">Projetos</v-tab>
      <v-tab class="information-tab" value="three">Contato</v-tab>
    </v-tabs>

    <v-divider></v-divider>

    <v-tabs-window v-model="tab" class="information-window">
      <v-tabs-window-item value="one">
        <v-sheet class="information-content" color="transparent">
          <p>
            Sou desenvolvedor de software com atuação voltada a meios de pagamento e integração entre sistemas.
            <br><br>
            Atualmente trabalho no desenvolvimento e manutenção de uma aplicação desktop para automação de pagamentos, construída com Electron, Vue.js e Node.js. Minha atuação envolve a implementação de funcionalidades e integrações com soluções de pagamento eletrônico, TEF, adquirentes e outros serviços do ecossistema de pagamentos.
            <br><br>
            Também atuo no desenvolvimento mobile para terminais SmartPOS, utilizando Flutter e Kotlin no Android. Nesse contexto, trabalho principalmente na integração com SDKs nativos e aplicações de pagamento via comunicação app-to-app, acompanhando desde a implementação e testes até processos de homologação com os adquirentes.
            <br><br>
            Tenho especial interesse por arquitetura de software, integração entre sistemas e tecnologias mais próximas da plataforma e do sistema operacional.
          </p>
        </v-sheet>
      </v-tabs-window-item>
      <v-tabs-window-item value="two">
        <v-sheet class="information-content" color="transparent">
          <article v-for="projeto in projetos" :key="projeto.url" class="project">
            <h2><a :href="projeto.url" target="_blank" rel="noopener noreferrer">{{ projeto.nome }} <span aria-hidden="true">↗</span></a></h2>
            <p>{{ projeto.descricao }}</p>
          </article>
        </v-sheet>
      </v-tabs-window-item>
      <v-tabs-window-item value="three">
        <v-sheet class="information-content" color="transparent">
          <p>Para conversar sobre desenvolvimento e integrações:</p>
          <ul class="contact-list">
            <li><a href="mailto:mauricioluan2023@gmail.com">mauricioluan2023@gmail.com</a></li>
            <li><a href="https://github.com/mauricioluanss" target="_blank" rel="noopener noreferrer">GitHub · mauricioluanss ↗</a></li>
            <li><a href="https://www.linkedin.com/in/mauricioluans/" target="_blank" rel="noopener noreferrer">LinkedIn · mauricioluans ↗</a></li>
          </ul>
        </v-sheet>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-container>
</template>

<script>
import { projetos } from "./projetos.js"

export default {
  data() {
    return {
      tab: "one",
      projetos
    }
  }
}
</script>

<style scoped>
.information {
  padding: 0;
  margin-top: 10px;
}

.information-tab {
  min-width: 0;
  padding-inline: 16px;
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0;
}

.information-window {
  margin-top: 24px;
}

.information-content {
  font-size: 0.85rem;
  line-height: 1.9;
  color: #656760;
}

@media (max-width: 600px) {
  .information-tab {
    padding-inline: 12px;
    font-size: 0.75rem;
  }
}
.project + .project { margin-top: 24px; padding-top: 20px; border-top: 1px solid #272b2726; }
.project h2 { font-size: 0.9rem; font-weight: 600; margin-bottom: 6px; }
a { color: #36594a; text-underline-offset: 4px; overflow-wrap: anywhere; }
a:hover { color: #203b30; }
a:focus-visible { outline: 2px solid #527367; outline-offset: 4px; }
.contact-list { padding-left: 20px; margin-top: 16px; }
.contact-list li + li { margin-top: 10px; }
</style>
