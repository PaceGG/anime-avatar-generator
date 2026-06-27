import { Paper, Box, Typography, Button } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import JSZip from "jszip";

interface ImagesViewProps {
  images: string[]; // base64
}

export default function ImagesView({ images }: ImagesViewProps) {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const handleImageClick = (image: string) => {
    setSelectedImages((prev) => {
      if (prev.includes(image)) {
        return prev.filter((img) => img !== image);
      } else {
        return [...prev, image];
      }
    });
  };

  const isAllSelected =
    images.length > 0 && images.every((img) => selectedImages.includes(img));

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedImages((prev) => prev.filter((img) => !images.includes(img)));
    } else {
      setSelectedImages((prev) => {
        const uniqueNewImages = images.filter((img) => !prev.includes(img));
        return [...prev, ...uniqueNewImages];
      });
    }
  };

  const handleClearAll = () => {
    setSelectedImages([]);
  };

  const handleSaveToComputer = async () => {
    if (selectedImages.length === 0) return;

    const zip = new JSZip();

    selectedImages.forEach((base64Data, index) => {
      const cleanBase64 = base64Data.replace(
        /^data:image\/(png|jpeg|jpg);base64,/,
        "",
      );

      zip.file(`image-${index + 1}.png`, cleanBase64, { base64: true });
    });

    try {
      const content = await zip.generateAsync({ type: "blob" });

      const link = document.createElement("a");
      link.href = URL.createObjectURL(content);
      link.download = `anime-avatars.zip`;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Ошибка при создании ZIP-архива:", error);
    }
  };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}
    >
      {/* Пул сгенерированных изображений */}
      <Paper
        sx={{
          p: 3,
          overflow: "auto",
          backgroundColor: "#f9f9f9",
          borderRadius: 2,
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            mb: 2,
            color: "text.secondary",
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          Выберите изображения:
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, 76px)",
            gap: 2,
            justifyContent: "center",
            mb: images.length > 0 ? 3 : 0,
          }}
        >
          {images.map((image, i) => {
            const isSelected = selectedImages.includes(image);
            return (
              <Box
                key={i}
                onClick={() => handleImageClick(image)}
                sx={{
                  cursor: "pointer",
                  borderRadius: 1,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  border: isSelected
                    ? "3px solid #1976d2"
                    : "3px solid transparent",
                  p: "2px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  "&:hover": {
                    transform: "scale(1.08)",
                    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.12)",
                  },
                }}
              >
                <Image
                  src={`data:image/png;base64,${image}`}
                  alt={`Image ${i + 1}`}
                  width={64}
                  height={64}
                  style={{
                    objectFit: "cover",
                    borderRadius: 4,
                    display: "block",
                  }}
                />
              </Box>
            );
          })}
        </Box>

        {/* Кнопка Выбрать все / Снять выделение */}
        {images.length > 0 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              borderTop: "1px solid #e0e0e0",
              pt: 2,
            }}
          >
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={handleSelectAll}
              sx={{ fontWeight: 600 }}
            >
              {isAllSelected ? "Снять выделение" : "Выбрать все"}
            </Button>
          </Box>
        )}
      </Paper>

      {/* Пул выбранных изображений */}
      {selectedImages.length > 0 && (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            bgcolor: "#f8f9fa",
            borderRadius: 2,
            border: "1px solid #e0e0e0",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              mb: 2,
              color: "text.secondary",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Выбранные изображения ({selectedImages.length}):
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1.5,
              justifyContent: "center",
              alignItems: "center",
              mb: 3,
            }}
          >
            {selectedImages.map((image, i) => (
              <Box
                key={i}
                onClick={() => handleImageClick(image)}
                sx={{
                  position: "relative",
                  cursor: "pointer",
                  borderRadius: 1,
                  overflow: "hidden",
                  width: 64,
                  height: 64,
                  transition: "all 0.2s ease-in-out",
                  border: "2px solid transparent",
                  "&:hover": {
                    transform: "scale(0.95)",
                    borderColor: "#d32f2f",
                    "& .delete-overlay": {
                      opacity: 1,
                    },
                  },
                }}
              >
                <Image
                  src={`data:image/png;base64,${image}`}
                  alt={`Selected ${i + 1}`}
                  width={64}
                  height={64}
                  style={{
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <Box
                  className="delete-overlay"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    bgcolor: "rgba(211, 47, 47, 0.2)",
                    opacity: 0,
                    transition: "opacity 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                  }}
                >
                  ✕
                </Box>
              </Box>
            ))}
          </Box>

          {/* Панель управления действиями */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              borderTop: "1px solid #e0e0e0",
              pt: 2,
            }}
          >
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={handleClearAll}
              sx={{ fontWeight: 600 }}
            >
              Удалить все
            </Button>

            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={handleSaveToComputer}
              sx={{ fontWeight: 600 }}
            >
              Скачать
            </Button>
          </Box>
        </Paper>
      )}
    </Box>
  );
}
