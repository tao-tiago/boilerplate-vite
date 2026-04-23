import { fireEvent, render } from "@testing-library/react"

import Action from "../action.component"

describe("<Action />", () => {
  const onClick = jest.fn()

  it("Should click the action", () => {
    const { getByTestId } = render(<Action onClick={onClick}>test</Action>)

    const buttonClick = getByTestId("button")
    fireEvent.click(buttonClick)

    expect(onClick).toHaveBeenCalled()
  })
})
