import { ActionProps } from "./action"

const Action = ({ onClick, children }: ActionProps) => (
  <button data-testid="button" onClick={onClick}>
    {children}
  </button>
)

export default Action
