"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.set("views", __dirname + "/views");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let taido = [
    { id: 1, type: "旋", name: "旋体直状突き", notes: "回転中の体軸を安定させ，技の後は構えに戻る．" },
    { id: 2, type: "運", name: "運体蹴り突き", notes: "昇降動作と蹴り・突きのつながりを意識する．" },
    { id: 3, type: "変", name: "変体海老蹴り", notes: "体を倒すときに支持を安定させ，姿勢が崩れないようにする．" },
    { id: 4, type: "捻", name: "捻体半月当て", notes: "支持を安定させ，胴体の捻りを意識する．" },
    { id: 5, type: "転", name: "転体背前転突き", notes: "前転から起き上がる際の姿勢と動作の連続性を意識する．" }
];

let nextTaidoId = 1;

for (let row of taido) {
    if (row.id >= nextTaidoId) {
        nextTaidoId = row.id + 1;
    }
}

app.get("/taido", (req, res) => {
    // 本来ならここにDBとのやり取りが入る
    res.render('taido', { data: taido });
});

app.get("/taido/create", (req, res) => {
    res.redirect('/public/taido_new.html');
});


app.get("/taido/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = taido.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("taido_detail", { data: detail });
});

app.get("/taido/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = taido.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("taido_delete", { data: detail });
});

app.get("/taido/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = taido.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("taido_edit", { data: detail });
});

app.post("/taido/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = taido.findIndex(row => row.id === id);
    
    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }
    const { type, name, notes } = req.body;
    taido[index] = { ...taido[index], type, name, notes };
    res.redirect('/taido/' + id);
});

app.post("/taido/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = taido.findIndex(row => row.id === id);

    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }

    taido.splice(index, 1);
    res.redirect('/taido');
});

app.post("/taido", (req, res) => {
    const id = nextTaidoId;
    const type = req.body.type;
    const name = req.body.name;
    const notes = req.body.notes;

    taido.push({ id, type, name, notes });
    nextTaidoId++;
    res.redirect('/taido');
});

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});
