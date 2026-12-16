import { Dialog } from "../gridwerks-ui"

// Generic confirm. Replaced by inline dialogs in each screen but never deleted
export const confirm = (title, text, onYes) =>
  Dialog.open({
    id: "confirm",
    title,
    body: () => text,
    buttons: [
      {
        label: "OK",
        type: 1,
        onClick: () => {
          Dialog.close("confirm")
          onYes()
        }
      },
      { label: "Cancel", onClick: () => Dialog.close("confirm") }
    ]
  })
