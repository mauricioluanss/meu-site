provider "github" {
  owner = var.github_owner
}

# Gerencia apenas a hospedagem; o repositorio existente nao e recriado.
resource "github_repository_pages" "portfolio" {
  repository = var.repository_name
  build_type = "workflow"
}
