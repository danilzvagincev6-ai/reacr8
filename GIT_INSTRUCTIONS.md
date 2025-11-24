Краткая инструкция по загрузке проекта в GitHub.

1) Настройка git (если ещё не настроено)
```bash
git config --global user.name "Ваше Имя"
git config --global user.email "you@example.com"
```

2) Инициализация репозитория, добавление файлов и коммит
```bash
cd d:/react3/my-react-project
git init
# создайте .gitignore перед добавлением, см. ниже
git add .
git commit -m "Initial commit"
```

3) Рекомендуемое .gitignore (создать файл .gitignore в корне)
Пример содержимого:
```text
node_modules/
dist/
build/
.env
.vscode/
.DS_Store
```

4) Создать репозиторий на GitHub
- Вручную: зайти на https://github.com → New repository → задать имя → Create repository.
- Через GitHub CLI:
```bash
# установите gh и выполните вход gh auth login
gh repo create <username>/<repo-name> --public --source=. --remote=origin --push
```

5) Если создали репозиторий вручную — привязать и запушить
```bash
git remote add origin https://github.com/<username>/<repo-name>.git
git branch -M main
git push -u origin main
```

6) Получить ссылку для шаринга
- Скопировать URL репозитория: https://github.com/<username>/<repo-name>
- Можно открыть репозиторий в браузере: gh repo view --web

7) Полезные примечания
- Для приватного репозитория на GitHub при шаринге нужно дать доступ или пригласить участников.
- Если хотите автоматические сборки/CI — добавьте GitHub Actions workflow (.github/workflows).
