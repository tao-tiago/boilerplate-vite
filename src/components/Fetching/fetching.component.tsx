import { Box, Spinner, useTheme } from "@chakra-ui/react"
import { NProgress } from "@tanem/react-nprogress"
import { useIsFetching, useIsMutating } from "react-query"

const Fetching = () => {
  const isFetching = !!useIsFetching()
  const isMutating = !!useIsMutating()
  const theme = useTheme()
  const colorTheme =
    "yellow.400" in theme.colors ? theme.colors["yellow.400"] : "#ECC94B"

  return (
    <NProgress isAnimating={isFetching || isMutating}>
      {({ animationDuration, isFinished, progress }) => (
        <Box
          opacity={isFinished ? 0 : 1}
          pointerEvents="none"
          transition={`opacity ${animationDuration}ms linear`}
        >
          <Box
            backgroundColor={colorTheme}
            height={1}
            left={0}
            marginLeft={`${(-1 + progress) * 100}%`}
            position="fixed"
            top={0}
            transition={`margin-left ${animationDuration}ms linear`}
            width="100%"
            zIndex={1031}
          >
            <Box
              boxShadow={`0 0 10px ${colorTheme}, 0 0 5px ${colorTheme}`}
              display="block"
              width={100}
              height="100%"
              opacity={1}
              position="absolute"
              right={0}
              transform="rotate(3deg) translate(0px, -4px)"
            />
          </Box>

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
        </Box>
      )}
    </NProgress>
  )
}

export default Fetching
