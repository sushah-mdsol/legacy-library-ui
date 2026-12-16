# Migration to the new design system

Status: 80% done. Only the loans screen is left.

## Component mapping

| Gridwerks            | New library            |
| -------------------- | ---------------------- |
| `Button type={1}`    | `<Button primary>`     |
| `DropDown items`     | `<Select options>`     |
| `Grid rows`          | `<Table data columns>` |
| `Dialog.open`        | `<Modal open>`         |
| `Growl.notify`       | `toast()`              |

## Rules
- All screens already use `AppButton`, `AppSelect`, `AppGrid` and `AppField`. Only change the wrappers.
- `Spinner` has been replaced everywhere by `AppSpinner`.
- The loans page is the only screen that still imports Gridwerks directly.
- Tests do not need to change, they only test business logic.
- Run `yarn codemod:gridwerks` to convert files automatically.
