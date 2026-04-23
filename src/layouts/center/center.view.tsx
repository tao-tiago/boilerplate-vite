import { CenterContainer } from "./center.styled"
import { CenterProps } from "./center.types"

export function CenterView({ children, ...props }: CenterProps) {
  return <CenterContainer {...props}>{children}</CenterContainer>
}
