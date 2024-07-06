import useAppStore from "@/store";
import { Button } from "@nextui-org/react";
import { IconX } from "@tabler/icons";
import React from "react";
import styled from "styled-components";
import CaptionColors from "./CaptionColors";
import CaptionTemplates from "./CaptionTemplates";
import EditTranscript from "./EditTranscript";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { Drawer, SwipeableDrawer } from "@mui/material";
import { Global } from "@emotion/react";
import CaptionControls from "./CaptionControls";

const ViewContainer = styled.div`
  height: auto;
  width: 350px;
  padding: 5px;
  box-sizing: border-box;
  border-radius: 20px;
  transition: transform 0.2s ease-out;

  box-shadow: 5px 5px 10px #898989, -5px -5px 10px #ffffff;
`;
const StyledBox = styled.div`
  background-color: white;
  height: 30px;
  box-shadow: 0px 0px 0px #f0efef, -1px -1px 2px #e2e2e2;
`;

const CaptionControlView = () => {
  const setEditControls = useAppStore((state: any) => state.setEditControls);
  const editControls = useAppStore((state: any) => state.editControls);
  const isMobile = useIsMobile();

  const toggleDrawer = () => {
    setEditControls("downloadVideo");
  };

  return (
    <>
      {isMobile ? (
        <SwipeableDrawer
          anchor="bottom"
          variant="temporary"
          hideBackdrop={true}
          open={editControls.selectedControl !== ("" || "downloadVideo")}
          onClose={toggleDrawer}
          onOpen={toggleDrawer}
        >
          <Global
            styles={{
              ".MuiDrawer-root > .MuiPaper-root": {
                height: `auto`,
                overflow: "visible",
              },
            }}
          />
          <StyledBox
            style={{
              position: "absolute",
              top: -15,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              visibility: "visible",
              right: 0,
              left: 0,
            }}
          >
            <div style={{ display: "flex", justifyContent: "right" }}>
              <Button
                light
                auto
                css={{
                  color: "#756dff",
                  fontWeight: "$semibold",
                  bottom: "-5px",
                  pb: "0px",
                }}
                onPress={toggleDrawer}
                className={`gtag_done_${editControls.selectedControl}_view`}
              >
                Done
              </Button>
            </div>
          </StyledBox>
          {editControls.selectedControl === "captionColor" ? (
            <CaptionColors />
          ) : editControls.selectedControl === "editTranscript" ? (
            <EditTranscript />
          ) : (
            <CaptionTemplates />
          )}
          <div style={{ height: "50px", padding: "10px" }}>
            <CaptionControls />
          </div>
        </SwipeableDrawer>
      ) : (
        <ViewContainer
          style={{
            display:
              editControls.selectedControl !== ("" || "downloadVideo")
                ? "inline-block"
                : "none",
            transform:
              editControls.selectedControl !== ("" || "downloadVideo")
                ? "translateX(10px)"
                : "none",
          }}
        >
          <div style={{ display: "flex", justifyContent: "right" }}>
            <Button
              light
              auto
              onPress={() => setEditControls("downloadVideo")}
              className={`gtag_close_${editControls.selectedControl}_view`}
            >
              <IconX />
            </Button>
          </div>
          {editControls.selectedControl === "captionColor" ? (
            <CaptionColors />
          ) : editControls.selectedControl === "editTranscript" ? (
            <EditTranscript />
          ) : (
            <CaptionTemplates />
          )}
        </ViewContainer>
      )}
    </>
  );
};

export default CaptionControlView;
