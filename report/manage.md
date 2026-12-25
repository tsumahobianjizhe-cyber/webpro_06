## 1．システム概要

本仕様書では，躰道技一覧表示システム，千葉工業大学施設一覧表示システム，仮面ライダーシステムの導入・起動・停止および運用方法を説明する．

3つのシステムは，1台のPC上で動作する1つのWebサーバーで管理する．サーバーを起動すると3つのシステムをすべて利用でき，停止するとすべてのシステムが利用できなくなる．各システムには，WebブラウザからそれぞれのURLにアクセスする．

| システム名 | 概要 |
|---|---|
| 躰道技一覧表示システム | 躰道の技の種類や名前，練習時に意識することを記録し，登録順に技を一覧表示する． |
| 千葉工業大学施設一覧表示システム | 施設の名前や用途を記録し，新習志野・津田沼のキャンパス別に施設を一覧表示する． |
| 仮面ライダーシステム | 仮面ライダーの放送年，名前，必殺技，変身者の名前を記録し，放送年の古い順に仮面ライダーを一覧表示する． |

各システムでは，一覧から名前を選んで詳細を確認できる．また，データの追加・変更・削除ができる．

## 2．動作環境

3つのシステムは，Node.jsとWebブラウザが動作するPCで利用できる．使用するNode.jsのバージョンに合わせて，対応するOSを用意する．

| 項目 | 動作環境 |
|---|---|
| OS | Node.js v26.12.1を使用する場合，macOS 13.5以降またはWindows 10以降（64ビット版）など |
| 実行環境 | Node.js，npm |
| 必要なパッケージ | Express，EJS |
| Webブラウザ | Google Chrome，Safari，Microsoft Edgeなど |
| 通信方式 | HTTP |
| ポート番号 | 8080 |

開発に使用した環境は，macOS 26.7.3，Node.js v26.12.1，npm 11.20.0，Express 4.22.3，EJS 3.1.10である．Windowsでの本システムの動作は未確認である．

## 3．ファイル構成

必要なパッケージは `webpro_06/` でインストールする．3つのシステムを起動するには，`report/` に移動して `node server.js` を実行する．導入・起動に関係する主なファイルとディレクトリを以下に示す．

```text
webpro_06/
├── package.json
├── package-lock.json
├── node_modules/
└── report/
    ├── server.js
    ├── public/
    │   ├── taido_new.html
    │   ├── facility_new.html
    │   └── rider_new.html
    ├── views/
    │   ├── taido.ejs
    │   ├── taido_detail.ejs
    │   ├── taido_edit.ejs
    │   ├── taido_delete.ejs
    │   ├── facility.ejs
    │   ├── facility_detail.ejs
    │   ├── facility_edit.ejs
    │   ├── facility_delete.ejs
    │   ├── rider.ejs
    │   ├── rider_detail.ejs
    │   ├── rider_edit.ejs
    │   └── rider_delete.ejs
    ├── manage.md
    └── spec.md
```

| ファイル・ディレクトリ | 役割 |
|---|---|
| `package.json` | プロジェクトで使用するパッケージを指定する． |
| `package-lock.json` | 各パッケージのバージョンを記録し，同じ構成でインストールできるようにする． |
| `node_modules/` | インストールしたパッケージを格納する．パッケージの導入時にnpmが自動で作成する． |
| `report/server.js` | 3システム共通のWebサーバーを起動し，データを管理する． |
| `report/public/` | 各システムの追加画面に使用するHTMLファイルを格納する． |
| `report/views/` | 各システムの一覧・詳細・変更・削除確認画面に使用するEJSファイルを格納する． |
| `report/manage.md` | 管理者向け仕様書． |
| `report/spec.md` | 開発者向け仕様書． |

画面用のファイル名は，先頭の `taido` が躰道，`facility` が大学施設，`rider` が仮面ライダーを表す．例えば，大学施設の追加画面には `public/facility_new.html`，詳細画面には `views/facility_detail.ejs` を使用する．
