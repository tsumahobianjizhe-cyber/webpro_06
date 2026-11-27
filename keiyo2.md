# 京葉線データベースアプリ（keiyo2）のページ遷移

詳細表示画面に削除ボタンを設け，選択した駅の削除処理を実行する．削除後は一覧画面に戻る．

```mermaid
flowchart LR
    list["一覧<br/>GET /keiyo2"]
    detail["詳細表示<br/>GET /keiyo2/:number"]
    edit["編集<br/>GET /keiyo2/edit/:number"]
    update["更新処理<br/>POST /keiyo2/update/:number"]
    new["新規登録<br/>GET /keiyo2/create"]
    create["新規登録処理<br/>POST /keiyo2"]
    delete["削除処理<br/>GET /keiyo2/delete/:number"]

    list -->|詳細表示| detail
    detail -->|一覧に戻る| list
    detail -->|編集| edit
    edit -->|更新を実行| update
    edit -->|一覧に戻る| list
    update -->|更新後| list

    list -->|新規登録| new
    new -->|登録を実行| create
    new -->|一覧に戻る| list
    create -->|登録後| list

    detail -->|削除ボタン| delete
    delete -->|削除後| list
```
