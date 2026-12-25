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

## 4．導入方法

### 4.1 必要なソフトウェアの確認

macOSではターミナル，WindowsではPowerShellを開き，以下のコマンドを1行ずつ実行する．

```bash
git --version
node -v
npm -v
```

それぞれのバージョン番号が表示されれば，ソースコードの取得とパッケージの導入に進むことができる．コマンドが見つからない場合は，[Git公式サイト](https://git-scm.com/install/)または[Node.js公式サイト](https://nodejs.org/ja/download)から必要なソフトウェアをインストールする．その後，ターミナルまたはPowerShellを開き直し，再度バージョン番号を確認する．

### 4.2 ソースコードの取得

プロジェクトを保存したいフォルダーでターミナルまたはPowerShellを開き，以下のコマンドを実行する．

```bash
git clone https://github.com/tsumahobianjizhe-cyber/webpro_06.git
cd webpro_06
```

`git clone` を実行すると，現在のフォルダー内に `webpro_06` フォルダーが作成される．`cd webpro_06` でその中に移動する．

### 4.3 パッケージの導入

`package.json` と `package-lock.json` がある `webpro_06/` で，以下のコマンドを実行する．

```bash
npm ci
```

必要なパッケージが `node_modules/` にインストールされる．3つのシステムは共通のパッケージを使用するため，この操作は初回に1度行う．

### 4.4 導入結果の確認

`webpro_06/` で以下のコマンドを実行する．

```bash
npm ls express ejs --depth=0
```

出力に `express@4.22.3` と `ejs@3.1.10` の両方が表示されれば，今回の開発環境と同じバージョンのパッケージが導入されている．続いて，次節の手順でサーバーを起動する．

## 5．サーバーの起動・アクセス・停止方法

### 5.1 サーバーの起動

「4．導入方法」を終えた状態では，作業ディレクトリは `webpro_06/` である．同じターミナルまたはPowerShellで，次のコマンドを順に実行する．

```bash
cd report
node server.js
```

`Server is running on port 8080` と表示されたら，起動は完了である．この操作で，躰道・大学施設・仮面ライダーの3システムを利用できる．利用中は，サーバーを起動したターミナルまたはPowerShellを開いたままにする．

### 5.2 各システムへのアクセス

サーバーを起動したパソコンでWebブラウザを開く．利用したいシステムのURLをアドレスバーに入力し，Enterキーを押す．対応する一覧画面が表示されることを確認する．

| システム | 一覧画面のURL |
| --- | --- |
| 躰道技一覧表示システム | `http://localhost:8080/taido` |
| 千葉工業大学施設一覧表示システム | `http://localhost:8080/facility` |
| 仮面ライダーシステム | `http://localhost:8080/rider` |

URLの `localhost` はブラウザを開いているパソコン自身を，`8080` はサーバーが接続を受け付けるポート番号を表す．

#### 補足：telnetで応答を確認する方法

telnetが利用できる環境では，サーバーを起動したパソコンで別のターミナルを開き，次のコマンドで接続する．

```sh
telnet localhost 8080
```

接続後，次の3行を1行ずつ入力する．3行目をEnterキーで確定した後，もう一度Enterキーを押して空行を送る．

```http
GET /taido HTTP/1.1
Host: localhost:8080
Connection: close
```

応答の先頭に `HTTP/1.1 200 OK` と表示され，応答本文に躰道の一覧画面のHTMLが含まれていれば，サーバーがその画面を返したことを確認できる．応答後は接続が閉じるため，別の一覧画面を確認するときは同じコマンドで再接続する．リクエストの1行目の `/taido` を，大学施設の場合は `/facility`，仮面ライダーの場合は `/rider` に変更する．

### 5.3 サーバーの停止と再起動

サーバーを起動したターミナルまたはPowerShellで `Ctrl + C` を押すと，3システムが同時に停止する．同じウィンドウで，作業ディレクトリが `report/` のままであれば，`node server.js` を実行すると再起動できる．

**再起動すると，3システムのデータは初期状態に戻る．**
