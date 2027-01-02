resource "github_repository" "smiel_hp" {
  name         = "smiel-hp"
  description  = "Sign Language Dance Class \"スマイル\" Homepage"
  homepage_url = "https://www.smile-sign.com"
  visibility   = "public"

  has_issues   = true
  has_projects = false
  has_wiki     = false

  allow_merge_commit     = false
  allow_rebase_merge     = false
  allow_squash_merge     = true
  delete_branch_on_merge = true
}
