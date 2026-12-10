from fastapi import APIRouter, HTTPException
from ..schemas import AskRequest, AskResponse, Recipe
from ..services.graph import related_dishes
from ..services.parser import get_recipes_cached
from ..services.rag import answer_question
from ..services.search import semantic_search

router = APIRouter(prefix="/api")

def _to_recipe(item: dict) -> Recipe:
    return Recipe(id=item["id"], name=item["name"], cuisine=item["cuisine"],
                  timeMinutes=item["time_minutes"], difficulty=item["difficulty"],
                  ingredients=item["ingredients"], diet=item["diet"], steps=item["steps"])

@router.get("/recipes", response_model=list[Recipe])
def list_recipes() -> list[Recipe]:
    return [_to_recipe(item) for item in get_recipes_cached()]

@router.get("/recipes/{recipe_id}", response_model=Recipe)
def get_recipe(recipe_id: str) -> Recipe:
    for item in get_recipes_cached():
        if item["id"] == recipe_id:
            return _to_recipe(item)
    raise HTTPException(status_code=404, detail="Рецепт не найден")

@router.get("/search")
def search_recipes(q: str, top_k: int = 5) -> dict:
    return {"results": semantic_search(q, min(max(top_k, 1), 20))}

@router.get("/related/{name}")
def get_related(name: str) -> dict:
    matches = related_dishes(name)
    if not matches:
        raise HTTPException(status_code=404, detail="Связи не найдены")
    return {"node": name, "dishes": matches}

@router.post("/ask", response_model=AskResponse)
def ask(payload: AskRequest) -> AskResponse:
    if not payload.query.strip():
        raise HTTPException(status_code=400, detail="Запрос не должен быть пустым")
    return AskResponse(**answer_question(payload.query))
