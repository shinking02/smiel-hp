locals {
  # Accepting checks only from GitHub Actions keeps other apps from satisfying them.
  github_actions_app_id = 15368

  repository_admin_role_id = 5
}

resource "github_repository_ruleset" "smiel_hp_default_branch" {
  name        = "default-branch"
  repository  = github_repository.smiel_hp.name
  target      = "branch"
  enforcement = "active"

  # Lets an admin merge a pull request whose required checks cannot run.
  bypass_actors {
    actor_id    = local.repository_admin_role_id
    actor_type  = "RepositoryRole"
    bypass_mode = "pull_request"
  }

  conditions {
    ref_name {
      include = ["~DEFAULT_BRANCH"]
      exclude = []
    }
  }

  rules {
    deletion         = true
    non_fast_forward = true

    pull_request {}

    required_status_checks {
      required_check {
        context        = "Result"
        integration_id = local.github_actions_app_id
      }
    }
  }
}
