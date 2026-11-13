# Portfólio — Mauricio Luan

Portfólio pessoal com Vue 3, Vuetify e Vite. Apresenta minha atuação em desenvolvimento, quatro projetos públicos e contatos.

Site: https://mauricioluanss.github.io/meu-site/

## Executar

Requer Node.js 22.12 ou superior e npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

O build gera os arquivos estáticos em `dist/`. `npm run preview` permite conferir esse resultado localmente.

## Fase 1 — DevOps na Prática

Objetivo: tornar a instalação, os testes, o build e a configuração da hospedagem reproduzíveis.

Requisitos funcionais: apresentação profissional, navegação entre Sobre mim, Projetos e Contato, links para os quatro repositórios e contato por e-mail/GitHub.

Requisitos técnicos: layout responsivo, idioma pt-BR, navegação por teclado, build estático, testes automatizados e ausência de credenciais no código.

### Integração contínua

O workflow [CI](https://github.com/mauricioluanss/meu-site/actions/workflows/ci.yml) roda em push e pull request para `main`, além de execução manual. Dois jobs verificam a aplicação e a infraestrutura:

- Aplicação: Node 22 → `npm ci` → `npm test` → `npm run build` → artefato `portfolio-dist`.
- Infraestrutura: Terraform 1.14 → `fmt -check` → `init -backend=false` → `validate`.

Falhas interrompem o job e deixam a execução com status de erro. Os testes em `tests/portfolio.test.js` montam o componente real e verificam a aba inicial, a troca para Projetos com quatro links e a troca para Contato com e-mail e GitHub. Não executam serviços externos.

### Infraestrutura como código

Os arquivos de `infra/` usam Terraform e o provider `integrations/github` para provisionar a hospedagem GitHub Pages no repositório existente. Não criam servidor, banco de dados ou recursos AWS. O GitHub fornece HTTPS e hospedagem dos arquivos estáticos; um runner Ubuntu temporário executa a CI. O site não requer backend nem variáveis secretas em tempo de execução.

O custo desta configuração em repositório público usa os recursos gratuitos do GitHub, sujeito às cotas da plataforma. A publicação é manual em [Publicar portfolio](https://github.com/mauricioluanss/meu-site/actions/workflows/deploy.yml), após testes e build. CD automático e containers ficam para a fase 2.

Veja [infra/README.md](infra/README.md) para reproduzir o provisionamento.

