import networkx as nx
from .parser import get_recipes_cached

def build_graph() -> nx.Graph:
    """Построить граф блюд, ингредиентов, кухонь и диет."""
    graph = nx.Graph()
    for recipe in get_recipes_cached():
        dish = recipe["name"]
        graph.add_node(dish, type="dish", recipe_id=recipe["id"])
        for ingredient in recipe.get("ingredients", []):
            graph.add_node(ingredient, type="ingredient")
            graph.add_edge(dish, ingredient, relation="contains")
        for cuisine in [recipe.get("cuisine")]:
            if cuisine:
                graph.add_node(cuisine, type="cuisine")
                graph.add_edge(dish, cuisine, relation="belongs_to")
        for diet in recipe.get("diet", []):
            graph.add_node(diet, type="diet")
            graph.add_edge(dish, diet, relation="suitable_for")
    return graph

def related_dishes(node: str) -> list[str]:
    graph = build_graph()
    if node not in graph:
        return []
    return sorted(n for n in graph.neighbors(node) if graph.nodes[n].get("type") == "dish")
