# One bucket holds the state of every root module, so production owns it.
resource "cloudflare_r2_bucket" "tfstate" {
  account_id = var.cloudflare_account_id
  name       = "smiel-hp-tfstate"
  location   = "apac"

  lifecycle {
    prevent_destroy = true
  }
}
