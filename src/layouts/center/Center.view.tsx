import { CenterContainer } from "./styled"
import { CenterProps } from "./types"

export function CenterView({ children, ...props }: CenterProps) {
  return <CenterContainer {...props}>{children}</CenterContainer>
}
