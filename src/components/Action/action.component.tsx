import { ActionProps } from "./action.model"

const Action = ({ onClick, children }: ActionProps) => (
  <button data-testid="button" onClick={onClick}>
    {children}
  </button>
)

export default Action
