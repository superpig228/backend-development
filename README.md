# ������ ��� <�㫨��ୠ� �����>

FastAPI-�ࢨ� �⠥� �楯�� �� Markdown/YAML, �⤠�� �� React-�������, ��ந� ��� ��� � ���।���⮢, �믮���� ���� � �ନ��� �⢥�� � 㪠������ ���筨���.

## �����

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

���㬥���� API: `http://localhost:8000/docs`; �஢�ઠ �ࢥ�: `/health`. ���� ᭠砫� �஡�� ChromaDB � sentence-transformers, ��⥬ �ᯮ���� १�ࢭ� ���� �� ᫮���. ��� ����易⥫��� �⢥⮢ �१ OpenAI ������ `OPENAI_API_KEY` � �����쭮� `.env`; ���� �� ��������.

## ��������

- `GET /api/recipes` - ᯨ᮪ �楯⮢;
- `GET /api/recipes/{recipe_id}` - ���� �楯�;
- `GET /api/search?q=��` - ����;
- `GET /api/related/{name}` - �裡 ���;
- `POST /api/ask` - �⢥� � ���筨����.

