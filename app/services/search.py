"""Поиск с попыткой векторной индексации и резервом по ключевым словам."""
from functools import lru_cache
import re
from .parser import get_recipes_cached

def _tokens(text: str) -> set[str]:
    return {word for word in re.findall(r"[\w-]+", text.casefold()) if len(word) > 2}

@lru_cache(maxsize=1)
def _vector_index():
    try:
        import chromadb
        from sentence_transformers import SentenceTransformer
        model = SentenceTransformer("all-MiniLM-L6-v2")
        collection = chromadb.PersistentClient(path="./chroma_db").get_or_create_collection("recipes")
        known = set(collection.get().get("ids", []))
        for recipe in get_recipes_cached():
            if recipe["id"] not in known:
                text = f"{recipe['name']}. {recipe['body']}"
                collection.add(ids=[recipe["id"]], documents=[text],
                    embeddings=[model.encode(text).tolist()], metadatas=[{"name": recipe["name"]}])
        return model, collection
    except Exception:
        return None

def semantic_search(query: str, top_k: int = 3) -> list[dict]:
    if top_k <= 0 or not query.strip():
        return []
    index = _vector_index()
    if index:
        model, collection = index
        if collection.count():
            result = collection.query(query_embeddings=[model.encode(query).tolist()], n_results=min(top_k, collection.count()))
            return [{"id": rid, "name": meta["name"], "score": round(1-distance, 3)}
                    for rid, meta, distance in zip(result["ids"][0], result["metadatas"][0], result["distances"][0])]
    query_words = _tokens(query)
    ranked = []
    for recipe in get_recipes_cached():
        text = " ".join([recipe["name"], recipe["cuisine"], recipe["body"],
                         " ".join(recipe["ingredients"]), " ".join(recipe["diet"])])
        words = _tokens(text)
        score = len(query_words & words) / len(query_words) if query_words else 0
        if score:
            ranked.append((score, recipe))
    ranked.sort(key=lambda pair: (-pair[0], pair[1]["name"], pair[1]["id"]))
    return [{"id": recipe["id"], "name": recipe["name"], "score": round(score, 3)} for score, recipe in ranked[:top_k]]
