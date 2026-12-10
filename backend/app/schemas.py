from pydantic import BaseModel, ConfigDict, Field

class Recipe(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: str
    name: str
    cuisine: str = "домашняя"
    time_minutes: int = Field(alias="timeMinutes", ge=0)
    difficulty: str = "не указана"
    ingredients: list[str] = []
    diet: list[str] = []
    steps: list[str] = []

class AskRequest(BaseModel):
    query: str = Field(min_length=1, max_length=1000)

class AskResponse(BaseModel):
    answer: str
    sources: list[str] = []
