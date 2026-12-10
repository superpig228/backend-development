import os
from .parser import get_recipes_cached
from .search import semantic_search

def answer_question(question: str) -> dict:
    """Найти контекст и сформировать ответ с источниками."""
    hits = semantic_search(question, top_k=3)
    ids = {hit["id"] for hit in hits}
    recipes = [r for r in get_recipes_cached() if r["id"] in ids]
    if not recipes:
        return {"answer": "В базе не нашлось подходящих рецептов. Назовите продукт или кухню.", "sources": []}
    if os.getenv("OPENAI_API_KEY"):
        try:
            from openai import OpenAI
            context = "\n\n".join(f"{r['name']}: {r['body']}" for r in recipes)
            response = OpenAI().chat.completions.create(model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
                messages=[{"role": "user", "content": f"Ответь только по этим рецептам; если сведений нет, скажи об этом.\n\n{context}\n\nВопрос: {question}"}])
            return {"answer": response.choices[0].message.content or "Не удалось ответить.", "sources": [r["name"] for r in recipes]}
        except Exception:
            pass
    names = ", ".join(r["name"] for r in recipes)
    return {"answer": f"По вашему запросу подходят: {names}. Откройте карточку, чтобы увидеть шаги.", "sources": [r["name"] for r in recipes]}
