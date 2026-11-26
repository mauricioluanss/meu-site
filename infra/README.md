# Hospedagem com Terraform

Pré-requisitos: Terraform 1.6 ou superior e acesso administrativo ao repositório `mauricioluanss/meu-site`. A versão validada é 1.14.0, com provider GitHub 6.13.0 fixado pelo lockfile.

O recurso `github_repository_pages.portfolio` habilita Pages em modo `workflow`. O repositório existente não é gerenciado nem recriado por este código.

## Provisionar

Defina `GITHUB_TOKEN` no ambiente da sessão, sem salvar o valor em arquivo. Use um token com acesso ao repositório e permissão de escrita em Pages. Um token clássico precisa do escopo `repo`.

```sh
cd infra
terraform init
terraform fmt -check
terraform validate
terraform plan -out=portfolio.tfplan
terraform apply portfolio.tfplan
terraform output site_url
```

Se Pages já estiver habilitado e o estado local não estiver disponível, importe antes do plano:

```sh
terraform import github_repository_pages.portfolio meu-site
terraform plan
```

Não versione tokens, planos ou `terraform.tfstate`. O estado local deve ser preservado para operações futuras. Para usar outra conta/repositório, informe `-var="github_owner=CONTA" -var="repository_name=REPOSITORIO"` nos comandos de plano/importação.

Após o provisionamento, um push para `main` inicia o workflow `CI e CD`, que valida e publica o build automaticamente. Também é possível executá-lo manualmente na aba Actions. O Terraform configura o serviço; o workflow envia o build para a hospedagem. `terraform destroy` desabilita Pages e retira o site do ar, sem excluir o repositório.

Referências: [provider GitHub](https://registry.terraform.io/providers/integrations/github/latest/docs), [recurso Pages](https://registry.terraform.io/providers/integrations/github/latest/docs/resources/repository_pages), [workflows do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
