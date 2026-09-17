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
            ​Atualmente trabalho no desenvolvimento e manutenção de uma aplicação desktop para automação de pagamentos, construída com Electron, Vue.js e Node.js. Minha atuação envolve a implementação de funcionalidades e integrações com soluções de pagamento eletrônico, TEF, adquirentes e outros serviços do ecossistema de pagamentos.
            <br><br>
            ​Também atuo no desenvolvimento mobile para terminais SmartPOS, utilizando Flutter e Kotlin no Android. Nesse contexto, trabalho principalmente na integração com SDKs nativos e aplicações de pagamento via comunicação app-to-app, acompanhando desde a implementação e testes até processos de homologação com os adquirentes.
            <br><br>
            ​Tenho especial interesse por arquitetura de software, integração entre sistemas e tecnologias mais próximas da plataforma e do sistema operacional.
          </p>
        </v-sheet>
      </v-tabs-window-item>
      <v-tabs-window-item value="two">
        <v-sheet class="information-content" color="transparent">Two</v-sheet>
      </v-tabs-window-item>
      <v-tabs-window-item value="three">
        <v-sheet class="information-content" color="transparent">Three</v-sheet>
      </v-tabs-window-item>
    </v-tabs-window>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      tab: null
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
</style>
