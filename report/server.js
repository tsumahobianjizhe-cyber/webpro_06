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

// 平成仮面ライダーのテレビシリーズ各作品の主役．year は放送開始年．
let rider = [
    { id: 1, year: 2000, name: "仮面ライダークウガ", special_move: "マイティキック", user_name: "五代雄介" },
    { id: 2, year: 2001, name: "仮面ライダーアギト", special_move: "ライダーキック", user_name: "津上翔一" },
    { id: 3, year: 2002, name: "仮面ライダー龍騎", special_move: "ドラゴンライダーキック", user_name: "城戸真司" },
    { id: 4, year: 2003, name: "仮面ライダーファイズ", special_move: "クリムゾンスマッシュ", user_name: "乾巧" },
    { id: 5, year: 2004, name: "仮面ライダーブレイド", special_move: "ライトニングブラスト", user_name: "剣崎一真" },
    { id: 6, year: 2005, name: "仮面ライダー響鬼", special_move: "音撃打・火炎連打の型", user_name: "ヒビキ" },
    { id: 7, year: 2006, name: "仮面ライダーカブト", special_move: "ライダーキック", user_name: "天道総司" },
    { id: 8, year: 2007, name: "仮面ライダー電王", special_move: "エクストリームスラッシュ", user_name: "野上良太郎" },
    { id: 9, year: 2008, name: "仮面ライダーキバ", special_move: "ダークネスムーンブレイク", user_name: "紅渡" },
    { id: 10, year: 2009, name: "仮面ライダーディケイド", special_move: "ディメンションキック", user_name: "門矢士" },
    { id: 11, year: 2009, name: "仮面ライダーW", special_move: "ジョーカーエクストリーム", user_name: "左翔太郎・フィリップ" },
    { id: 12, year: 2010, name: "仮面ライダーオーズ", special_move: "タトバキック", user_name: "火野映司" },
    { id: 13, year: 2011, name: "仮面ライダーフォーゼ", special_move: "ライダーロケットドリルキック", user_name: "如月弦太朗" },
    { id: 14, year: 2012, name: "仮面ライダーウィザード", special_move: "ストライクウィザード", user_name: "操真晴人" },
    { id: 15, year: 2013, name: "仮面ライダー鎧武", special_move: "無頼キック", user_name: "葛葉紘汰" },
    { id: 16, year: 2014, name: "仮面ライダードライブ", special_move: "スピードロップ", user_name: "泊進ノ介" },
    { id: 17, year: 2015, name: "仮面ライダーゴースト", special_move: "オメガドライブ オレ", user_name: "天空寺タケル" },
    { id: 18, year: 2016, name: "仮面ライダーエグゼイド", special_move: "マイティクリティカルストライク", user_name: "宝生永夢" },
    { id: 19, year: 2017, name: "仮面ライダービルド", special_move: "ボルテックフィニッシュ", user_name: "桐生戦兎" },
    { id: 20, year: 2018, name: "仮面ライダージオウ", special_move: "タイムブレーク", user_name: "常磐ソウゴ" }
];

let nextRiderId = 1;

for (let row of rider) {
    if (row.id >= nextRiderId) {
        nextRiderId = row.id + 1;
    }
}

let facility = [
    { id: 1, name: "4号館（体育館）", uses: "運動やトレーニング", campus: "新習志野" },
    { id: 2, name: "6号館（図書館）", uses: "図書の閲覧や貸出", campus: "新習志野" },
    { id: 3, name: "13号館（食堂棟）", uses: "食事や多目的ホールの利用", campus: "新習志野" },
    { id: 4, name: "3号館", uses: "食堂，購買，ラウンジの利用", campus: "津田沼" },
    { id: 5, name: "5号館（図書館）", uses: "図書の閲覧や貸出", campus: "津田沼" },
    { id: 6, name: "6号館", uses: "講義の受講", campus: "津田沼" }
];

let nextFacilityId = 1;

for (let row of facility) {
    if (row.id >= nextFacilityId) {
        nextFacilityId = row.id + 1;
    }
}

function isBlank(value) {
    return typeof value !== "string" || value.trim() === "";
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

    const { type, name, notes } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("技の名前を入力してください");
    }

    if (isBlank(type)) {
        return res.status(400).send("技の種類を選択してください");
    }

    if (!["旋", "運", "変", "捻", "転"].includes(type)) {
        return res.status(400).send("技の種類が不正です");
    }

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

    const { type, name, notes } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("技の名前を入力してください");
    }

    if (isBlank(type)) {
        return res.status(400).send("技の種類を選択してください");
    }

    if (!["旋", "運", "変", "捻", "転"].includes(type)) {
        return res.status(400).send("技の種類が不正です");
    }

    const id = nextTaidoId;
    taido.push({ id, type, name, notes });
    nextTaidoId++;
    res.redirect('/taido');
});

app.get("/facility", (req, res) => {
    res.render('facility', { data: facility });
});

app.get("/facility/create", (req, res) => {
    res.redirect('/public/facility_new.html');
});

app.post("/facility", (req, res) => {

    const { name, uses, campus } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("施設名を入力してください");
    }

    if (isBlank(campus)) {
        return res.status(400).send("キャンパスを選択してください");
    }

    if (!["新習志野", "津田沼"].includes(campus)) {
        return res.status(400).send("キャンパス名が不正です");
    }

    const id = nextFacilityId;
    facility.push({ id, name, uses, campus });
    nextFacilityId++;
    res.redirect('/facility');
});

app.get("/facility/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = facility.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("facility_detail", { data: detail });
});

app.get("/facility/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = facility.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("facility_delete", { data: detail });
});

app.get("/facility/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = facility.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("facility_edit", { data: detail });
});

app.post("/facility/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = facility.findIndex(row => row.id === id);

    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }

    const { name, uses, campus } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("施設名を入力してください");
    }

    if (isBlank(campus)) {
        return res.status(400).send("キャンパスを選択してください");
    }

    if (!["新習志野", "津田沼"].includes(campus)) {
        return res.status(400).send("キャンパス名が不正です");
    }

    facility[index] = { ...facility[index], name, uses, campus };
    res.redirect('/facility/' + id);
});

app.post("/facility/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = facility.findIndex(row => row.id === id);

    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }

    facility.splice(index, 1);
    res.redirect('/facility');
});

app.get("/rider", (req, res) => {
    const sortedRiders = [...rider].sort((a, b) => a.year - b.year);
    res.render('rider', { data: sortedRiders });
});

app.get("/rider/create", (req, res) => {
    res.redirect('/public/rider_new.html');
});

app.post("/rider", (req, res) => {

    const { year: yearText, name, special_move, user_name } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("ライダー名を入力してください");
    }

    if (isBlank(yearText)) {
        return res.status(400).send("放送年を入力してください");
    }

    const year = Number(yearText);

    if (!Number.isInteger(year) || year < 1) {
        return res.status(400).send("放送年が不正です");
    }

    const id = nextRiderId;
    rider.push({ id, year, name, special_move, user_name });
    nextRiderId++;
    res.redirect('/rider');
});

app.get("/rider/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = rider.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("rider_detail", { data: detail });
});

app.get("/rider/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = rider.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("rider_delete", { data: detail });
});

app.get("/rider/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const detail = rider.find(row => row.id === id);

    if (detail === undefined) {
        return res.status(404).send("データが存在しません");
    }

    res.render("rider_edit", { data: detail });
});

app.post("/rider/edit/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = rider.findIndex(row => row.id === id);

    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }

    const { year: yearText, name, special_move, user_name } = req.body || {};

    if (isBlank(name)) {
        return res.status(400).send("ライダー名を入力してください");
    }

    if (isBlank(yearText)) {
        return res.status(400).send("放送年を入力してください");
    }

    const year = Number(yearText);

    if (!Number.isInteger(year) || year < 1) {
        return res.status(400).send("放送年が不正です");
    }

    rider[index] = { ...rider[index], year, name, special_move, user_name };
    res.redirect('/rider/' + id);
});

app.post("/rider/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = rider.findIndex(row => row.id === id);

    if (index === -1) {
        return res.status(404).send("データが存在しません");
    }

    rider.splice(index, 1);
    res.redirect('/rider');
});

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});
