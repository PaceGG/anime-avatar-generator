import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:4000",
});

const generator = {
  getModels() {
    return api
      .get("/models")
      .then((response) => response.data)
      .catch((error) => {
        console.error("Не удалось загрузить модели: ", error);
        return [];
      });
  },

  generate(model: string, amount: number) {
    return api
      .get("/generate", {
        params: {
          model: model,
          num: amount,
        },
      })
      .then((response) => response.data)
      .catch((error) => {
        console.error("Не удалось сгенерировать изображения: ", error);
        return [];
      });
  },
};

export default generator;
