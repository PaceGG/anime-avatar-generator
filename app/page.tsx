"use client";

import useGenerator from "./hooks/useGenerator";
import Header from "./components/Header";
import ImagesView from "./components/ImagesView";
import { Box } from "@mui/material";

export default function Home() {
  const generator = useGenerator();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        m: 1,
      }}
    >
      <Header
        models={{
          list: generator.models,
          current: generator.currentModel,
          select: generator.handleSelectModel,
        }}
        generate={generator.generate}
      />
      {generator.images.length > 0 && <ImagesView images={generator.images} />}
    </Box>
  );
}
