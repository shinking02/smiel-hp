## Communication

- Please use Japanese for conversation with humans.
- Keep your answers concise and be careful not to cause cognitive load.
- Clarify ambiguous instructions by asking questions.
- Do not proceed with implementation without user confirmation when asking questions or discussing things.

## Coding Style

- Avoid excessive comments and let the code speak for itself.
- Write comments only when there are intentions or backgrounds that cannot be inferred from the code.
- Strive to write concise comments in English.
- Emphasize readability and maintainability.
- Strictly define the contract layer and keep the implementation layer reproducible.
- Enforce separation of concerns: describe each unit only by what it owns, never by who uses it or how, and never rely on knowledge that is not explicit.
- Always prefix Git commit messages and keep them in English within 50 characters.

## Documentation

- Treat every document committed to the repository as debt that must be maintained. Write only what stays true without updates, and leave out details that change easily, such as versions, counts, file paths, or current status.
- Decide the message you want to convey first, then write it with the minimum terms. Do not mention any term, word, or background the message does not need.
- Keep documents self-contained. Link to other documents, issues, or pull requests only when the message cannot stand without them.
- These rules do not apply to ephemeral text such as pull request or issue bodies and review comments.
