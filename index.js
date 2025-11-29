const express = require("express");
require("dotenv").config();
const cors = require("cors");
const {
  malumot_Oqish,
  malumot_Yozish,
} = require("./malumot_sozlamalari/malumot_sozlamalari");
const { v4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3007;

// ------------------------------------------animals uchun

// get

app.get("/get_all_animals", (kelayotgan, chiqayotgan) => {
  try {
    const getdagi_malumot = malumot_Oqish("animals.json");
    chiqayotgan.status(200).json(getdagi_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// get one

app.get("/get_one_animals/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const get_onedagi_malumot = malumot_Oqish("animals.json");

    let topilgan_malumot = null;

    for (let i = 0; i < get_onedagi_malumot.length; i++) {
      let malumot = get_onedagi_malumot[i];
      if (malumot.id === id) {
        topilgan_malumot = malumot;
      }
    }
    console.log(topilgan_malumot);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }
    chiqayotgan.status(200).json(topilgan_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// post

app.post("/add_animal", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;

    const postga_kelgan_malumot = malumot_Oqish("animals.json");
    postga_kelgan_malumot.push({
      id: v4(),
      nomi,
      yeguligi,
    });
    malumot_Yozish("animals.json", postga_kelgan_malumot);
    chiqayotgan.status(201).json({
      message: "Yangi malumot qo'shildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// update

app.put("/update_animal/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("animals.json");
    const topilgan_malumot = malumot.find((bolak) => bolak.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    malumot.forEach((qism) => {
      if (qism.id === id) {
        qism.nomi = nomi ? nomi : qism.nomi;
        qism.yeguligi = yeguligi ? yeguligi : qism.yeguligi;
      }
    });

    malumot_Yozish("animals.json", malumot);
    chiqayotgan.status(200).json({
      message: "Malumot yangilandi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// delete

app.delete("/delete_animal/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("animals.json");
    const topilgan_malumot = malumot.find((qism) => qism.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    for (let i = 0; i < malumot.length; i++) {
      let data = malumot[i];
      if (data.id === id) {
        malumot.splice(i, 1);
      }
    }

    malumot_Yozish("animals.json", malumot);
    chiqayotgan.status(200).json({
      message: "O'chirildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});


//-----------------drinks uchun 

// get

app.get("/get_all_drink", (kelayotgan, chiqayotgan) => {
  try {
    const getdagi_malumot = malumot_Oqish("drink.json");
    chiqayotgan.status(200).json(getdagi_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// get one

app.get("/get_one_drink/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const get_onedagi_malumot = malumot_Oqish("drink.json");

    let topilgan_malumot = null;

    for (let i = 0; i < get_onedagi_malumot.length; i++) {
      let malumot = get_onedagi_malumot[i];
      if (malumot.id === id) {
        topilgan_malumot = malumot;
      }
    }
    console.log(topilgan_malumot);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }
    chiqayotgan.status(200).json(topilgan_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// post

app.post("/add_drink", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;

    const postga_kelgan_malumot = malumot_Oqish("drink.json");
    postga_kelgan_malumot.push({
      id: v4(),
      nomi,
      yeguligi,
    });
    malumot_Yozish("drink.json", postga_kelgan_malumot);
    chiqayotgan.status(201).json({
      message: "Yangi malumot qo'shildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// update

app.put("/update_drink/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("drink.json");
    const topilgan_malumot = malumot.find((bolak) => bolak.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    malumot.forEach((qism) => {
      if (qism.id === id) {
        qism.nomi = nomi ? nomi : qism.nomi;
        qism.yeguligi = yeguligi ? yeguligi : qism.yeguligi;
      }
    });

    malumot_Yozish("drink.json", malumot);
    chiqayotgan.status(200).json({
      message: "Malumot yangilandi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// delete

app.delete("/delete_drink/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("drink.json");
    const topilgan_malumot = malumot.find((qism) => qism.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    for (let i = 0; i < malumot.length; i++) {
      let data = malumot[i];
      if (data.id === id) {
        malumot.splice(i, 1);
      }
    }

    malumot_Yozish("drink.json", malumot);
    chiqayotgan.status(200).json({
      message: "O'chirildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});


//-----------fruits uchun
// get

app.get("/get_all_fruits", (kelayotgan, chiqayotgan) => {
  try {
    const getdagi_malumot = malumot_Oqish("fruits.json");
    chiqayotgan.status(200).json(getdagi_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// get one

app.get("/get_one_fruits/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const get_onedagi_malumot = malumot_Oqish("fruits.json");

    let topilgan_malumot = null;

    for (let i = 0; i < get_onedagi_malumot.length; i++) {
      let malumot = get_onedagi_malumot[i];
      if (malumot.id === id) {
        topilgan_malumot = malumot;
      }
    }
    console.log(topilgan_malumot);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }
    chiqayotgan.status(200).json(topilgan_malumot);
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// post

app.post("/add_fruits", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;

    const postga_kelgan_malumot = malumot_Oqish("fruits.json");
    postga_kelgan_malumot.push({
      id: v4(),
      nomi,
      mevaturi,
    });
    malumot_Yozish("fruits.json", postga_kelgan_malumot);
    chiqayotgan.status(201).json({
      message: "Yangi malumot qo'shildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// update

app.put("/update_fruits/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { nomi, yeguligi } = kelayotgan.body;
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("fruits.json");
    const topilgan_malumot = malumot.find((bolak) => bolak.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    malumot.forEach((qism) => {
      if (qism.id === id) {
        qism.nomi = nomi ? nomi : qism.nomi;
        qism.yeguligi = yeguligi ? yeguligi : qism.yeguligi;
      }
    });

    malumot_Yozish("fruits.json", malumot);
    chiqayotgan.status(200).json({
      message: "Malumot yangilandi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});

// delete

app.delete("/delete_fruits/:id", (kelayotgan, chiqayotgan) => {
  try {
    const { id } = kelayotgan.params;

    const malumot = malumot_Oqish("fruits.json");
    const topilgan_malumot = malumot.find((qism) => qism.id === id);

    if (!topilgan_malumot) {
      return chiqayotgan.status(404).json({
        message: "Malumot topilmadi",
      });
    }

    for (let i = 0; i < malumot.length; i++) {
      let data = malumot[i];
      if (data.id === id) {
        malumot.splice(i, 1);
      }
    }

    malumot_Yozish("fruits.json", malumot);
    chiqayotgan.status(200).json({
      message: "O'chirildi",
    });
  } catch (error) {
    chiqayotgan.status(500).json({
      message: error.message,
    });
  }
});


app.listen(PORT, () => {
  console.log("Server is running at:", PORT);
});
