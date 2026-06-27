import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { useNumberValidation } from "../hooks/useNumberValidation";

interface HeaderProps {
  models: {
    list: string[];
    current: string;
    select: (model: string) => void;
  };
  generate: (model: string, amount: number) => void;
}

export default function Header({ models, generate }: HeaderProps) {
  const handleSelectModel = (event: SelectChangeEvent) => {
    models.select(event.target.value as string);
  };

  const modelNames: Record<string, string> = {
    gan_epoch_012: "Эпоха 12",
    gan_epoch_015_best: "Эпоха 15",
    gan_epoch_022: "Эпоха 22",
    gan_epoch_042: "Эпоха 42",
    gan_epoch_065: "Эпоха 65",
  };

  const amount = useNumberValidation({
    min: 1,
    max: 100,
    initialValue: 16,
    errorMessages: {
      min: "Минимум 1 изображение",
      max: "Максимум 100 изображений",
      required: "Укажите количество",
      invalid: "Введите корректное число",
    },
  });

  const handleGenerate = () => {
    generate(models.current, amount.value);
  };

  return (
    <Paper className="p-4 flex gap-2">
      <FormControl className="w-[200px]">
        <InputLabel>Модель</InputLabel>
        <Select
          value={models.current}
          label="Модель"
          onChange={handleSelectModel}
        >
          {models.list.map((model, i) => (
            <MenuItem key={i} value={model}>
              {modelNames[model]}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl>
        <TextField
          type="number"
          label="Количество"
          value={amount.value}
          onChange={amount.handleChange}
          error={!!amount.error}
          helperText={amount.error}
        />
      </FormControl>
      <Button
        variant="contained"
        disabled={models.current === ""}
        onClick={handleGenerate}
      >
        Сгенерировать
      </Button>
    </Paper>
  );
}
