"use client";

import { useEffect, useState } from "react";
import generator from "../api/api";

export default function useGenerator() {
  const [models, setModels] = useState<string[]>([]);
  const [currentModel, setCurrentModel] = useState<string>("");
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchModels = async () => {
      const models = await generator.getModels();
      setModels(models);
      setCurrentModel(models.at(-1));
    };

    fetchModels();
  }, []);

  const handleSelectModel = (model: string) => {
    setCurrentModel(model);
  };

  const generate = async (
    model: string = currentModel,
    amount: number = 16,
  ) => {
    const images = await generator.generate(model, amount);
    console.log(images);
    setImages(images);
  };

  return { models, currentModel, handleSelectModel, generate, images };
}
