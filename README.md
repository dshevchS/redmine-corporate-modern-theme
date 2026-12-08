# Corporate Modern Theme (Redmine 7)

Modernes dunkelgrünes Corporate-Theme für **Redmine 7.0+** (Propshaft-kompatibel), abgestimmt auf das Plugin [dshevchS/redmine-modern-home](https://github.com/dshevchS/redmine-modern-home) sowie `kanban` und `redmine_issue_dynamic_edit`.

## Installation (Redmine 7 / Docker)

In Redmine 7 liegen Themes unter `/usr/src/redmine/themes/` (nicht unter `public/themes/`). Der Zielordner muss **`corporate_modern`** heißen:

```bash
docker exec -it <CONTAINER_NAME> bash -c '
  cd /usr/src/redmine/themes &&
  git clone https://github.com/dshevchS/redmine-corporate-modern-theme.git corporate_modern
'
docker restart <CONTAINER_NAME>
```

Anschließend in Redmine unter **Administration → Einstellungen → Anzeige → Thema** **`Corporate modern`** auswählen und speichern.
