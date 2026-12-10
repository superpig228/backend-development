from functools import lru_cache
from pathlib import Path
import frontmatter

RECIPES_DIR = Path(__file__).resolve().parents[2] / "recipes"

def load_recipes() -> list[dict]:
    """Загрузить рецепты из Markdown с YAML front matter."""
    recipes = []
    for path in sorted(RECIPES_DIR.glob("*.md")):
        post = frontmatter.load(path)
        item = dict(post.metadata)
        item.setdefault("id", path.stem.replace("_", "-"))
        item.setdefault("name", path.stem.replace("_", " ").title())
        item.setdefault("cuisine", "домашняя")
        item.setdefault("time_minutes", 0)
        item.setdefault("difficulty", "не указана")
        item.setdefault("ingredients", [])
        item.setdefault("diet", [])
        item.setdefault("steps", [])
        item["body"] = post.content
        recipes.append(item)
    return recipes

@lru_cache(maxsize=1)
def get_recipes_cached() -> tuple[dict, ...]:
    return tuple(load_recipes())
