# Portfólio — Mauricio Luan

Portfólio pessoal com Vue 3, Vuetify e Vite, utilizado no trabalho de DevOps na Prática.

Site: https://mauricioluanss.github.io/meu-site/

## Executar localmente

Requer Node.js 22.12 ou superior e npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

O build é gerado em `dist/`. Os três testes verificam a aba inicial, os links dos projetos e os contatos.

## Fase 1 — Configuração e automação inicial

Objetivo: apresentar minha atuação profissional, projetos e contatos e automatizar a validação do código.

Requisitos: abas Sobre mim, Projetos e Contato, quatro repositórios públicos, interface responsiva e hospedagem estática. O site não precisa de backend nem banco de dados.

Na fase 1, a CI executava instalação, testes e build em push/PR para `main`. O Terraform configurava GitHub Pages no repositório existente, e a publicação era manual. Os scripts e as instruções de provisionamento estão em [infra/](infra/README.md).

## Fase 2 — CD, Docker e Compose

O workflow [CI e CD](https://github.com/mauricioluanss/meu-site/actions/workflows/ci.yml) amplia a CI da fase 1:

1. Instala as dependências, executa os testes e gera o build.
2. Constrói e inicia o portfólio com Docker Compose e confere se a página responde em `localhost:8080`.
3. Em paralelo, valida os scripts Terraform.
4. Com as validações aprovadas, publica automaticamente no GitHub Pages.

Push em `main` executa o fluxo completo. Pull requests validam sem publicar. `Run workflow` na `main` permite executar o fluxo manualmente. Uma falha nas validações impede o deploy.

![Fluxograma do pipeline](docs/fluxograma.svg)

### Containerização e script de deploy

O Dockerfile tem duas etapas: Node compila o projeto; Nginx serve os arquivos de `dist/`. O Compose define o serviço e o mapeamento da porta 8080 para a porta 80 do container.

Em uma máquina com Docker e Compose v2:

```sh
docker compose up --build --detach
```

Abra http://localhost:8080. O script `bash scripts/deploy.sh` executa o mesmo deploy e mostra o estado do serviço. Pode ser usado em Linux ou Git Bash com Docker disponível. Para encerrar:

```sh
docker compose down
```

O container é executado no runner Linux do Actions para demonstrar Docker e Compose. O GitHub Pages continua hospedando o build estático; ele não executa containers. Não é necessário contratar servidor ou criar conta AWS.

### Demonstração, resultados e melhorias

Exemplo de uso: alterar uma descrição, fazer commit e push para `main`, acompanhar os jobs em Actions e conferir a atualização na URL do site. Os logs da execução demonstram os testes, o container e o deploy.

A fase 2 substitui a publicação manual pelo CD e acrescenta uma forma de executar o portfólio com Docker. O Compose é suficiente para gerenciar este único serviço; não há necessidade de um cluster.

Limitações: os testes de componente não cobrem todos os navegadores, a verificação HTTP é básica e o container de demonstração é temporário. Melhorias futuras possíveis são testes em navegador e deploy do container em um servidor, caso o projeto passe a precisar de backend. Nenhuma dessas melhorias faz parte desta entrega.
