import { useIsFetching, useIsMutating } from "react-query"
import { Spinner } from "@chakra-ui/react"
import { NProgress } from "@tanem/react-nprogress"

import Bar from "./Bar"
import Container from "./Container"

const Fetching = () => {
  const isFetching = !!useIsFetching()
  const isMutating = !!useIsMutating()

  return (
    <NProgress isAnimating={isFetching || isMutating}>
      {({ animationDuration, isFinished, progress }) => (
        <Container
          animationDuration={animationDuration}
          isFinished={isFinished}
        >
          <Bar animationDuration={animationDuration} progress={progress} />
          <Spinner
            width="25px"
            height="25px"
            position="fixed"
            top="10px"
            left="10px"
            zIndex="1031"
            thickness="4px"
            speed="0.65s"
            color="#ECC94B"
            emptyColor="#F6E05E"
            role="status"
            transform="translate(-50%, -50%)"
          />
        </Container>
      )}
    </NProgress>
  )
}

export default Fetching
